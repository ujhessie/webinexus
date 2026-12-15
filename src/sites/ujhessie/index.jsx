import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import "./style.css";
import { Header } from "../../componentes/layout/Header";
import { Footer } from "./componentes/Footer";
import {
    RevealObserver,
    ScrollTop,
} from "../../componentes/RevealObserver.jsx";

const linksHeader = {
    Início: "/#inicio",
    "Quem eu sou": "/sobre",
    "Meus trabalhos": "/portfolio",
    Contatos: "/#contato",
};

const configCTA = {
    textoCTA: "Fale Comigo",
    urlCTA: "https://wa.me/5598988740103",
};

// Páginas públicas que começam com hero/banner: o header flutua transparente sobre ele.
// Design system e 404 não têm hero e mantêm a faixa escura sólida.
const temHeroNoTopo = (pathname) =>
    pathname === "/" ||
    pathname === "/sobre" ||
    pathname === "/portfolio" ||
    pathname.startsWith("/projetos/");

export const UjhessieSite = () => {
    const { pathname, hash } = useLocation();

    // Menu usa âncoras da Home (/#sobre-mim) — rola até a seção em qualquer página
    useEffect(() => {
        if (!hash) return;
        document
            .getElementById(hash.slice(1))
            ?.scrollIntoView({ behavior: "smooth" });
    }, [pathname, hash]);

    return (
        <div className="flex min-h-svh flex-col bg-[#06010d] text-white">
            <ScrollTop />
            <RevealObserver />
            {/* Home, Meus trabalhos e projeto individual: header transparente sobre o
                hero/banner. Demais páginas: mesmo visual preto e branco, com fundo
                escuro sólido para não misturar com o conteúdo. */}
            <Header
                variante={temHeroNoTopo(pathname) ? "sobreposto" : "solido"}
                logo="/ujhessie-logo.svg"
                altLogo="Ujhessie"
                links={linksHeader}
                configCTA={configCTA}
            />
            <div className="flex-1">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};
