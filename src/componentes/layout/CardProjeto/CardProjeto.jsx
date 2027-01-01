import { useRef } from "react";
import { Link } from "react-router-dom";
import { FolderGit2, ArrowUpRight } from "lucide-react";
import { useProjetos } from "../../../contexts/ProjetosContext.jsx";
import {
    MOVIMENTO,
    gsap,
    ScrollTrigger,
    useGSAP,
    proximaPosicaoDaCascata,
} from "../../../motion/gsap.js";
import "./CardProjeto.css";

/* Tilt 3D: a capa abre em máscara e o texto entra em cascata ao rolar.
   Com mouse, o card inclina até ±5°, a capa faz parallax e a luz segue o
   cursor. Constantes do movimento ficam aqui no topo. */
const MIDIA_RECORTE_INICIAL = "inset(8% 5% 8% 5% round 21px 21px 0 0)";
const MIDIA_RECORTE_FINAL = "inset(0% 0% 0% 0% round 21px 21px 0 0)";
const ESCALA_INICIAL = 1.2;
const ESCALA_REPOUSO = 1.08;
const ESCALA_HOVER = 1.12;
const INCLINACAO_MAXIMA = 5; // graus no eixo Y; o eixo X usa 70% disso
const PARALLAX_X = 8; // px para cada lado
const PARALLAX_Y = 6;
const ATRASO_ITENS = 0.18;
const ATRASO_SELO = 0.4;
const LIMIAR_ENTRADA = "top 90%";

const CONSULTAS_MOUSE = {
    movimento: "(prefers-reduced-motion: no-preference)",
    mouse: "(hover: hover) and (pointer: fine)",
};

export const CardProjeto = ({ id, basePath = "/projetos" }) => {
    const { getProjetoPorId, getCategoria } = useProjetos();
    const cardRef = useRef(null);
    const linkRef = useRef(null);
    const projeto = getProjetoPorId(id);

    useGSAP(
        () => {
            const card = cardRef.current;
            const link = linkRef.current;
            if (!card || !link) return;

            const midia = card.querySelector(".card-projeto__midia");
            const img = card.querySelector(".card-projeto__img");
            const brilho = card.querySelector(".card-projeto__brilho");
            const selo = card.querySelector(".card-projeto__ao-vivo");
            const anel = card.querySelector(".card-projeto__pulso i");
            // Camadas em Z (profundidade no tilt): categoria, topo, descrição, tags
            const camadas = [
                [card.querySelector(".card-projeto__categoria"), 8],
                [card.querySelector(".card-projeto__topo"), 26],
                [card.querySelector(".card-projeto__descricao"), 12],
                [card.querySelector(".card-projeto__tags"), 16],
            ].filter(([elemento]) => elemento);
            const itens = camadas.map(([elemento]) => elemento);

            const mm = gsap.matchMedia();

            /* Entrada: máscara na capa + cascata dos itens (só com movimento) */
            mm.add(CONSULTAS_MOUSE.movimento, () => {
                camadas.forEach(([elemento, z]) => gsap.set(elemento, { z }));

                gsap.set(card, { autoAlpha: 0, y: 36 });
                if (midia) gsap.set(midia, { clipPath: MIDIA_RECORTE_INICIAL });
                if (img) gsap.set(img, { scale: ESCALA_INICIAL });
                gsap.set(itens, { autoAlpha: 0, y: 14 });
                if (selo) gsap.set(selo, { autoAlpha: 0, scale: 0.85 });

                const entrada = gsap.timeline({
                    paused: true,
                    defaults: { ease: MOVIMENTO.easing },
                });
                entrada
                    .to(card, { autoAlpha: 1, y: 0, duration: MOVIMENTO.lenta }, 0)
                    .to(
                        midia,
                        { clipPath: MIDIA_RECORTE_FINAL, duration: MOVIMENTO.lenta },
                        0,
                    )
                    .to(
                        img,
                        { scale: ESCALA_REPOUSO, duration: MOVIMENTO.lenta },
                        0,
                    )
                    .to(
                        itens,
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: MOVIMENTO.padrao,
                            stagger: MOVIMENTO.cascata,
                        },
                        ATRASO_ITENS,
                    );
                if (selo) {
                    entrada.to(
                        selo,
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: MOVIMENTO.padrao,
                            ease: "back.out(1.6)",
                        },
                        ATRASO_SELO,
                    );
                }

                let chamada;
                ScrollTrigger.create({
                    trigger: card,
                    start: LIMIAR_ENTRADA,
                    once: true,
                    onEnter: () => {
                        const posicao = proximaPosicaoDaCascata();
                        chamada = gsap.delayedCall(
                            posicao * MOVIMENTO.cascataCards,
                            () => entrada.play(0),
                        );
                    },
                });

                /* Anel do ponto "Ver ao vivo" pulsando */
                if (anel) {
                    gsap.fromTo(
                        anel,
                        { scale: 1, opacity: 0.65 },
                        {
                            scale: 2.7,
                            opacity: 0,
                            duration: 1.9,
                            ease: "power1.out",
                            repeat: -1,
                            repeatDelay: 0.9,
                            delay: 0.9,
                        },
                    );
                }

                return () => chamada?.kill();
            });

            /* Hover 3D: inclinação, parallax, luz e elevação (mouse + movimento) */
            mm.add(CONSULTAS_MOUSE, (contexto) => {
                if (!contexto.conditions.movimento || !contexto.conditions.mouse)
                    return;

                const definirX = gsap.quickSetter(card, "--mx", "px");
                const definirY = gsap.quickSetter(card, "--my", "px");
                const opcoes = {
                    duration: MOVIMENTO.padrao,
                    ease: MOVIMENTO.easing,
                };
                const capaX = img && gsap.quickTo(img, "x", opcoes);
                const capaY = img && gsap.quickTo(img, "y", opcoes);
                // quickTo não aceita o atalho "scale" (é alias de scaleX + scaleY)
                const capaEscalaX = img && gsap.quickTo(img, "scaleX", opcoes);
                const capaEscalaY = img && gsap.quickTo(img, "scaleY", opcoes);
                const definirEscalaCapa = (valor) => {
                    capaEscalaX?.(valor);
                    capaEscalaY?.(valor);
                };
                const rotacaoX = gsap.quickTo(link, "rotationX", opcoes);
                const rotacaoY = gsap.quickTo(link, "rotationY", opcoes);

                const hover = gsap.timeline({ paused: true });
                hover.fromTo(
                    link,
                    { y: 0 },
                    { y: -6, ...opcoes },
                    0,
                );
                if (selo) {
                    hover.fromTo(selo, { y: 0 }, { y: -6, ...opcoes }, 0);
                }
                if (brilho) {
                    hover.to(brilho, { opacity: 1, ...opcoes }, 0);
                }

                const aoEntrar = () => {
                    hover.play();
                    definirEscalaCapa(ESCALA_HOVER);
                };

                const aoMover = (evento) => {
                    const area = card.getBoundingClientRect();
                    const px = gsap.utils.clamp(
                        0,
                        1,
                        (evento.clientX - area.left) / area.width,
                    );
                    const py = gsap.utils.clamp(
                        0,
                        1,
                        (evento.clientY - area.top) / area.height,
                    );

                    definirX(evento.clientX - area.left);
                    definirY(evento.clientY - area.top);

                    if (capaX) capaX((px - 0.5) * -PARALLAX_X * 2);
                    if (capaY) capaY((py - 0.5) * -PARALLAX_Y * 2);
                    rotacaoY((px - 0.5) * INCLINACAO_MAXIMA * 2);
                    rotacaoX((0.5 - py) * INCLINACAO_MAXIMA * 0.7 * 2);
                };

                const aoSair = () => {
                    hover.reverse();
                    definirEscalaCapa(ESCALA_REPOUSO);
                    if (capaX) capaX(0);
                    if (capaY) capaY(0);
                    rotacaoX(0);
                    rotacaoY(0);
                };

                card.addEventListener("pointerenter", aoEntrar);
                card.addEventListener("pointermove", aoMover);
                card.addEventListener("pointerleave", aoSair);

                return () => {
                    card.removeEventListener("pointerenter", aoEntrar);
                    card.removeEventListener("pointermove", aoMover);
                    card.removeEventListener("pointerleave", aoSair);
                };
            });

            return () => mm.revert();
        },
        { scope: cardRef },
    );

    if (!projeto) return null;

    const {
        titulo,
        breveDescricao,
        categorias = [],
        tags = [],
        imagens = {},
        links = [],
    } = projeto;
    const temCapaValida = Boolean(
        imagens.capa && imagens.capa.trim().length > 18,
    );
    const temDescricao = Boolean(breveDescricao && breveDescricao.trim());
    const nomesCategorias = categorias
        .map((chave) => getCategoria(chave)?.label)
        .filter(Boolean);

    // Link principal com URL de verdade = projeto no ar. O selo abre o deploy
    // em nova aba, sem tirar o clique do card para a página interna.
    const linkAoVivo = links.find(
        (link) =>
            link.principal &&
            typeof link.url === "string" &&
            /^https?:\/\/.+\..+/i.test(link.url),
    );

    return (
        <article ref={cardRef} className='card-projeto'>
            <Link
                ref={linkRef}
                to={`${basePath}/${id}`}
                className='card-projeto__link'
                aria-label={`Ver projeto ${titulo}`}
            >
                <span className='card-projeto__borda' aria-hidden='true' />

                {/* Capa — sem texto por cima */}
                <div className='card-projeto__midia'>
                    {temCapaValida ? (
                        <img
                            src={imagens.capa}
                            alt=''
                            loading='lazy'
                            draggable='false'
                            className='card-projeto__img'
                        />
                    ) : (
                        <div className='card-projeto__fallback img-fallback'>
                            <FolderGit2 className='w-10 h-10 text-white/15' />
                        </div>
                    )}
                    <div className='card-projeto__brilho' aria-hidden='true' />
                </div>

                {/* Texto — sempre abaixo da capa, em fundo sólido */}
                <div className='card-projeto__corpo'>
                    {nomesCategorias.length > 0 && (
                        <p className='card-projeto__categoria'>
                            {nomesCategorias.map((nome) => (
                                <span key={nome}>{nome}</span>
                            ))}
                        </p>
                    )}

                    <div className='card-projeto__topo'>
                        <h3 className='card-projeto__titulo'>{titulo}</h3>
                        <span className='card-projeto__seta' aria-hidden='true'>
                            <ArrowUpRight className='i1' />
                            <ArrowUpRight className='i2' />
                        </span>
                    </div>

                    {temDescricao && (
                        <p className='card-projeto__descricao'>
                            {breveDescricao}
                        </p>
                    )}

                    {tags.length > 0 && (
                        <ul className='card-projeto__tags'>
                            {tags.map((tag) => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </Link>

            {linkAoVivo && (
                <a
                    href={linkAoVivo.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`Visite ${titulo} ao vivo (abre em nova aba)`}
                    className='card-projeto__ao-vivo'
                >
                    <span className='card-projeto__pulso' aria-hidden='true'>
                        <i />
                    </span>
                    Ver ao vivo
                    <ArrowUpRight aria-hidden='true' />
                </a>
            )}
        </article>
    );
};
