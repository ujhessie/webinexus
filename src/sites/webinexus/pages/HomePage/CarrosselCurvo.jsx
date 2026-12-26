import { useEffect, useRef } from "react";

const CARD_POOL_SIZE = 9;
const AUTOPLAY_DELAY = 3200;
const AUTOPLAY_EASE = 7.5;
const SMALL_BREAKPOINT = 160;
const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1280;
// Escala aparente dos cards nas pontas do leque (o centro fica em escala 1)
const MAX_SCALE = 1.36;
// Abertura máxima do leque (radianos) nas pontas
const THETA_MAX = 0.78;
// Expoente da curva de escala/ângulo ao longo do leque
const CURVE_POWER = 1.4;
// Quanto as pontas sobem em relação à largura do card
const VERTICAL_LIFT = 0.08;
// Fração da largura do palco ocupada pelo conjunto de cards
const USABLE_RATIO = 0.96;
const MAX_CARD_WIDTH = 280;
// Zona de fade dos cards que entram/saem nas bordas do leque (em slots)
const FADE_START = 0.15;
const FADE_SPAN = 0.8;

const getVisibleCount = (width) => {
    if (width < SMALL_BREAKPOINT) return 1;
    if (width < MOBILE_BREAKPOINT) return 3;
    if (width < TABLET_BREAKPOINT) return 5;
    return 7;
};

export const CarrosselCurvo = ({ slides }) => {
    const stageRef = useRef(null);
    const worldRef = useRef(null);

    useEffect(() => {
        const stage = stageRef.current;
        const world = worldRef.current;
        if (!stage || !world || slides.length === 0) return undefined;

        const cards = Array.from(world.children);
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        // offset atual (fracionário durante o snap/arraste) e o card central alvo (inteiro)
        let offset = 0;
        let target = 0;
        let dragging = false;
        let startX = 0;
        let startOffset = 0;
        let lastTime = performance.now();
        let nextAdvanceAt = lastTime + AUTOPLAY_DELAY;
        let lastStageWidth = 0;
        let frameId;

        // Geometria do leque, recalculada quando a largura do palco muda
        let cardWidth = 160;
        let pitch = 172;
        let gap = 6;
        let halfVisible = 3;
        let fadeStart = 3.15;
        let recycleThreshold = 4.5;
        let perspective = 1000;
        let txTable = [0];

        // Monta a posição (translateX, antes da perspectiva) de cada slot inteiro para que o vão
        // projetado entre cards vizinhos seja sempre igual ao gap, do centro até as pontas.
        // Devolve a tabela de translateX e a borda externa do último card totalmente visível.
        const buildLayout = (c, p, gapPx) => {
            const c2 = c / 2;
            const table = [0];
            let prevOuter = c2;
            let extent = c2;
            const limit = Math.ceil(recycleThreshold) + 2;
            for (let s = 1; s <= limit; s += 1) {
                const t = Math.min(1, s / fadeStart);
                const scale = 1 + (MAX_SCALE - 1) * Math.pow(t, CURVE_POWER);
                const theta = THETA_MAX * t;
                const depth = p * (1 - 1 / scale);
                const sin = Math.sin(theta);
                const cos = Math.cos(theta);
                const nearDen = p - depth - c2 * sin;
                const farDen = p - depth + c2 * sin;
                // Borda do card voltada ao centro = borda externa do card anterior + gap
                const inner = prevOuter + gapPx;
                const tx = (inner * farDen) / p + c2 * cos;
                const outer = ((tx + c2 * cos) * p) / nearDen;
                table.push(tx);
                prevOuter = outer;
                if (s === halfVisible) extent = outer;
            }
            return { table, extent };
        };

        const scaleAt = (slot) => {
            const t = Math.min(1, Math.abs(slot) / fadeStart);
            return 1 + (MAX_SCALE - 1) * Math.pow(t, CURVE_POWER);
        };

        // translateX (sem sinal) para um slot fracionário, interpolando entre slots inteiros
        const translateXAt = (slot) => {
            const absSlot = Math.abs(slot);
            const i0 = Math.min(Math.floor(absSlot), txTable.length - 1);
            const i1 = Math.min(i0 + 1, txTable.length - 1);
            const f = absSlot - Math.floor(absSlot);
            return txTable[i0] + (txTable[i1] - txTable[i0]) * f;
        };

        const updateGeometry = () => {
            const stageWidth = stage.clientWidth || window.innerWidth;
            if (stageWidth === lastStageWidth) return;
            lastStageWidth = stageWidth;

            const visibleCount = getVisibleCount(stageWidth);
            halfVisible = Math.floor(visibleCount / 2);
            gap = stageWidth < MOBILE_BREAKPOINT ? 4 : 6;
            // Os cards ficam 100% opacos até fadeStart e somem em fadeStart + FADE_SPAN
            fadeStart = halfVisible + FADE_START;
            recycleThreshold = halfVisible + 1.5;
            perspective = Math.max(900, Math.min(1800, stageWidth * 1.05));

            // Largura útil da janela (desconta a barra de rolagem): o leque fica centrado na área visível
            const contentWidth = document.documentElement.clientWidth || stageWidth;
            const halfExtent = Math.min(stageWidth, contentWidth) * (USABLE_RATIO / 2);
            // Maior largura de card em que o leque totalmente visível cabe no palco
            let lo = 30;
            let hi = MAX_CARD_WIDTH;
            if (buildLayout(hi, perspective, gap).extent <= halfExtent) {
                lo = hi;
            } else {
                for (let i = 0; i < 28; i += 1) {
                    const mid = (lo + hi) / 2;
                    if (buildLayout(mid, perspective, gap).extent <= halfExtent) lo = mid;
                    else hi = mid;
                }
            }
            cardWidth = lo;
            txTable = buildLayout(cardWidth, perspective, gap).table;
            // Passo médio (para o arraste): distância projetada entre o centro e o slot 1
            pitch = halfVisible >= 1 ? txTable[1] * scaleAt(1) : cardWidth + gap;

            // Altura do palco: maior meia-altura projetada (inclui as pontas que surgem no fade)
            const c2 = cardWidth / 2;
            let maxHalf = 0;
            for (let s = 0; s <= halfVisible; s += 1) {
                const t = Math.min(1, s / fadeStart);
                const scale = 1 + (MAX_SCALE - 1) * Math.pow(t, CURVE_POWER);
                const theta = THETA_MAX * t;
                const depth = perspective * (1 - 1 / scale);
                const nearDen = perspective - depth - c2 * Math.sin(theta);
                const lift = Math.pow(t, 1.6) * cardWidth * VERTICAL_LIFT;
                maxHalf = Math.max(maxHalf, (cardWidth * 0.625 + lift) * (perspective / nearDen));
            }
            const fadeNearDen = perspective - perspective * (1 - 1 / MAX_SCALE) - c2 * Math.sin(THETA_MAX);
            const fadeTop = (cardWidth * 0.625 + cardWidth * VERTICAL_LIFT) * (perspective / fadeNearDen);
            maxHalf = Math.max(maxHalf, fadeTop * 0.9);
            stage.style.setProperty("--carrossel-card-width", `${cardWidth}px`);
            stage.style.setProperty("--carrossel-perspective", `${perspective}px`);
            stage.style.setProperty("--carrossel-stage-height", `${Math.ceil(maxHalf * 2 + 16)}px`);
        };

        const render = () => {
            // Recicla os cards que saíram da janela para o outro lado do loop infinito
            const entries = cards.map((card) => {
                let virtualIndex = Number(card.dataset.virtualIndex);
                let slot = virtualIndex - offset;

                if (slot < -recycleThreshold) {
                    const ciclos = Math.ceil((-recycleThreshold - slot) / CARD_POOL_SIZE);
                    virtualIndex += ciclos * CARD_POOL_SIZE;
                    card.dataset.virtualIndex = String(virtualIndex);
                } else if (slot > recycleThreshold) {
                    const ciclos = Math.ceil((slot - recycleThreshold) / CARD_POOL_SIZE);
                    virtualIndex -= ciclos * CARD_POOL_SIZE;
                    card.dataset.virtualIndex = String(virtualIndex);
                }

                return { card, virtualIndex, slot: virtualIndex - offset };
            });

            entries.forEach(({ card, virtualIndex, slot }) => {
                const absSlot = Math.abs(slot);
                const fadeIn = 1 - (absSlot - fadeStart) / FADE_SPAN;
                const opacity = Math.max(0, Math.min(1, fadeIn));
                const inView = opacity > 0.02;
                card.style.display = inView ? "block" : "none";
                card.setAttribute("aria-hidden", inView ? "false" : "true");
                if (!inView) return;

                // t vai de 0 (centro) a 1 (ponta do leque)
                const t = Math.min(1, absSlot / fadeStart);
                // Cilindro côncavo: as pontas ficam à frente (z > 0) e crescem na perspectiva
                const scale = 1 + (MAX_SCALE - 1) * Math.pow(t, CURVE_POWER);
                const depth = perspective * (1 - 1 / scale);
                // Posição horizontal vem da tabela de espaçamento (vão igual em todo o leque)
                const x = Math.sign(slot) * translateXAt(slot);
                const y = -Math.pow(t, 1.6) * cardWidth * VERTICAL_LIFT;
                const angle = Math.sign(slot) * THETA_MAX * t;
                card.style.opacity = opacity < 1 ? opacity.toFixed(3) : "1";
                card.style.pointerEvents = opacity < 1 ? "none" : "";
                card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${depth.toFixed(2)}px) rotateY(${(-angle).toFixed(4)}rad)`;

                const slideIndex = ((virtualIndex % slides.length) + slides.length) % slides.length;
                const slide = slides[slideIndex];
                const image = card.querySelector("img");
                if (image.dataset.src !== slide.src) {
                    image.src = slide.src;
                    image.alt = slide.alt;
                    image.dataset.src = slide.src;
                }
            });
        };

        const tick = (now) => {
            const elapsed = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            if (!dragging) {
                if (!reducedMotion.matches && now >= nextAdvanceAt) {
                    target = Math.round(target) + 1;
                    nextAdvanceAt = now + AUTOPLAY_DELAY;
                }
                const diff = target - offset;
                if (Math.abs(diff) > 0.0005) {
                    offset += diff * (reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed * AUTOPLAY_EASE));
                    if (Math.abs(target - offset) < 0.0005) offset = target;
                } else {
                    offset = target;
                }
            }
            render();
            frameId = requestAnimationFrame(tick);
        };

        const onPointerDown = (event) => {
            dragging = true;
            startX = event.clientX;
            startOffset = offset;
            target = offset;
            stage.setPointerCapture(event.pointerId);
        };
        const onPointerMove = (event) => {
            if (!dragging) return;
            offset = startOffset - (event.clientX - startX) / pitch;
            target = offset;
        };
        const stopDragging = () => {
            if (!dragging) return;
            dragging = false;
            target = Math.round(offset);
            nextAdvanceAt = performance.now() + AUTOPLAY_DELAY;
        };
        const onMotionPreferenceChange = () => {
            lastTime = performance.now();
            nextAdvanceAt = lastTime + AUTOPLAY_DELAY;
        };
        const onResize = () => {
            updateGeometry();
            render();
        };

        stage.addEventListener("pointerdown", onPointerDown);
        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerup", stopDragging);
        stage.addEventListener("pointercancel", stopDragging);
        reducedMotion.addEventListener("change", onMotionPreferenceChange);
        window.addEventListener("resize", onResize);
        updateGeometry();
        render();
        frameId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("resize", onResize);
            stage.removeEventListener("pointerdown", onPointerDown);
            stage.removeEventListener("pointermove", onPointerMove);
            stage.removeEventListener("pointerup", stopDragging);
            stage.removeEventListener("pointercancel", stopDragging);
            reducedMotion.removeEventListener("change", onMotionPreferenceChange);
        };
    }, [slides]);

    if (!slides.length) return null;

    return (
        <div
            ref={stageRef}
            className="carrossel-curvo-stage"
            role="region"
            aria-label="Galeria de trabalhos da Web iNexus"
        >
            <div ref={worldRef} className="carrossel-curvo-world" aria-live="off">
                {Array.from({ length: CARD_POOL_SIZE }, (_, index) => (
                    <div
                        className="carrossel-curvo-card"
                        key={index}
                        data-virtual-index={index - Math.floor(CARD_POOL_SIZE / 2)}
                    >
                        <img alt="" decoding="async" draggable="false" />
                    </div>
                ))}
            </div>
        </div>
    );
};
