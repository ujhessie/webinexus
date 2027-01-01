import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* Tokens de movimento do sistema — use sempre estes valores.
   Personalidade "premium técnico": um easing assinatura, três durações
   (180 / 450 / 900 ms) e entrada em máscara + cascata. */
export const MOVIMENTO = {
    easing: "power3.out",
    rapida: 0.18,
    padrao: 0.45,
    lenta: 0.9,
    cascata: 0.06,
    cascataCards: 0.085,
};

/* Cards que entram na tela no mesmo instante recebem posições seguidas na
   cascata (0, 1, 2…); quem entra depois de uma pausa recomeça do zero. */
let lote = { inicio: 0, total: 0 };

export const proximaPosicaoDaCascata = () => {
    const agora = performance.now();
    if (agora - lote.inicio > 120) lote = { inicio: agora, total: 0 };
    return lote.total++;
};

export { gsap, ScrollTrigger, useGSAP };
