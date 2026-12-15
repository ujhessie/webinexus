import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Menu, X } from "lucide-react";

const normalizarDestino = (url) => {
    const [caminho, hash = ""] = url.split("#");
    return {
        caminho: caminho || "/",
        hash: hash ? `#${hash}` : "",
    };
};

const estaAtivo = (pathname, hash, url) => {
    const destino = normalizarDestino(url);

    // Links sem hash (ex.: /portfolio) permanecem ativos nas rotas filhas
    if (!destino.hash) {
        if (destino.caminho === "/") return pathname === "/" && !hash;

        return (
            pathname === destino.caminho ||
            pathname.startsWith(`${destino.caminho}/`)
        );
    }

    if (destino.caminho !== pathname) return false;

    // Na home sem hash, "Início" é o item ativo
    if (pathname === "/" && !hash) return destino.hash === "#inicio";

    return hash === destino.hash;
};

export const Header = ({
    logo = "/ujhessie-logo.svg",
    altLogo = "UJHESSIE",
    links = {},
    configCTA = {},
    variante = "padrao",
}) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { pathname, hash } = useLocation();
    const sobreposto = variante === "sobreposto";
    const solido = variante === "solido";
    // Sobreposto e sólido compartilham o visual preto e branco (nav clara, item ativo branco, CTA cinza).
    // A diferença é só o posicionamento/fundo: sobreposto flutua sobre o hero, sólido tem faixa escura própria.
    const claro = sobreposto || solido;

    return (
        <header
            className={`w-full z-50 ${
                sobreposto
                    ? "absolute inset-x-0 top-0 border-b border-white/5 bg-transparent py-2 shadow-[0_4px_4px_rgba(0,0,0,0.05)] lg:py-[10px]"
                    : solido
                      ? "relative border-b border-white/5 bg-[#06010d] py-2 shadow-[0_4px_4px_rgba(0,0,0,0.05)] lg:py-[10px]"
                      : "relative bg-preto-escuro"
            }`}
        >
            <div
                className={
                    claro
                        ? "mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:h-[72px] sm:px-10 lg:h-[92px] lg:px-[70px]"
                        : "content-section py-5 sm:py-6 flex items-center justify-between"
                }
            >
                <Logo logo={logo} alt={altLogo} claro={claro} />

                <NavDesktop
                    links={links}
                    pathname={pathname}
                    hash={hash}
                    claro={claro}
                />

                <BotaoCTA configCTA={configCTA} claro={claro} />

                <BotaoHamburguer
                    isOpen={isMenuOpen}
                    onToggle={() => setIsMenuOpen(!isMenuOpen)}
                />
            </div>

            <MenuMobile
                isOpen={isMenuOpen}
                links={links}
                pathname={pathname}
                hash={hash}
                configCTA={configCTA}
                claro={claro}
                onClose={() => setIsMenuOpen(false)}
            />
        </header>
    );
};

const Logo = ({ logo, alt, href = "/", claro = false }) => {
    return (
        <Link to={href} aria-label='Voltar para a página inicial'>
            <img
                src={logo}
                alt={alt}
                className={`${
                    claro ? "h-6 sm:h-[25px] lg:h-[26px]" : "h-6 sm:h-7"
                } w-auto object-contain`}
            />
        </Link>
    );
};

const NavDesktop = ({ links = {}, pathname, hash, claro = false }) => {
    return (
        <nav
            className={
                claro
                    ? "hidden lg:flex items-center gap-6 rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-[9px] backdrop-blur-[5px]"
                    : "hidden lg:flex items-center bg-white/6 border border-white/10 rounded-full p-1.5" /* taste-skill-ignore: contêiner da navegação pede borda fina */
            }
            aria-label='Navegação principal'
        >
            <ul
                className={`flex items-center list-none m-0 p-0 ${
                    claro ? "gap-6" : "gap-1"
                }`}
            >
                {Object.entries(links).map(([texto, url]) => {
                    const isActive = estaAtivo(pathname, hash, url);

                    return (
                        <li key={texto}>
                            <Link
                                to={url}
                                className={`button-press font-titulo text-sm whitespace-nowrap rounded-full transition-colors ${
                                    claro
                                        ? `inline-flex h-[42px] items-center justify-center ${
                                              isActive
                                                  ? "bg-white px-6 font-medium text-black"
                                                  : "font-normal text-white/60 hover:text-white"
                                          }`
                                        : `block px-5 py-2 ${
                                              isActive
                                                  ? "grad-btn sombra-nav text-white font-semibold"
                                                  : "text-white/75 hover:text-white hover:bg-white/5 font-medium"
                                          }`
                                }`}
                            >
                                {texto}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

const BotaoCTA = ({ configCTA = {}, claro = false }) => {
    const { textoCTA = "Fale conosco", urlCTA } = configCTA;

    if (!textoCTA) return null;

    return (
        <div className='hidden lg:flex items-center'>
            <a
                href={urlCTA || "#"}
                target='_blank'
                rel='noopener noreferrer'
                className={
                    claro
                        ? "button-press inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-cinza px-6 font-titulo text-base font-medium text-black transition-colors hover:bg-white"
                        : "button-press sombra-btn grad-btn inline-flex items-center gap-3 px-6 py-3.5 text-white font-titulo font-bold text-sm tracking-wider uppercase rounded-xl hover:-translate-y-0.5"
                }
            >
                <FaWhatsapp className={claro ? "text-lg" : ""} />
                <span>{textoCTA}</span>
            </a>
        </div>
    );
};

const BotaoHamburguer = ({ isOpen, onToggle }) => (
    <button
        type='button'
        onClick={onToggle}
        className='lg:hidden p-2 -mr-2 text-white rounded-lg hover:bg-white/10 transition-colors'
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isOpen}
    >
        {isOpen ? <X className='w-7 h-7' /> : <Menu className='w-7 h-7' />}
    </button>
);

const MenuMobile = ({
    isOpen,
    links = {},
    pathname,
    hash,
    configCTA = {},
    claro = false,
    onClose,
}) => (
    <div
        className={`lg:hidden absolute top-full left-0 w-full px-6 py-6 flex flex-col gap-4 z-50 transition-[opacity,transform] duration-300 ${
            claro
                ? "border-b border-white/5 bg-[#0a0a0c]/95 backdrop-blur-xl"
                : "bg-[#0a0a0c]/98"
        } ${
            isOpen
                ? "opacity-100 translate-y-0"
                : "pointer-events-none -translate-y-2 opacity-0"
        }`}
    >
        <nav className='flex flex-col gap-1.5' aria-label='Navegação móvel'>
            {Object.entries(links).map(([texto, url], i) => {
                const isActive = estaAtivo(pathname, hash, url);

                return (
                    <Link
                        key={texto}
                        to={url}
                        onClick={onClose}
                        style={{ animationDelay: `${i * 45}ms` }}
                        className={`px-4 py-3 rounded-xl font-titulo text-sm animate-fade-in-up transition-colors ${
                            claro
                                ? isActive
                                    ? "bg-white text-black font-semibold"
                                    : "text-white/80 hover:text-white hover:bg-white/5 font-medium"
                                : isActive
                                  ? "grad-btn sombra-nav text-white font-semibold"
                                  : "text-white/80 hover:text-white hover:bg-white/5 font-medium"
                        }`}
                    >
                        {texto}
                    </Link>
                );
            })}
        </nav>

        {configCTA?.textoCTA && (
            <a
                href={configCTA.urlCTA || "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={`button-press flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl mt-5 w-full ${
                    claro
                        ? "bg-cinza font-titulo text-base font-medium text-black hover:bg-white"
                        : "sombra-btn grad-btn text-white font-titulo font-bold text-sm tracking-wider uppercase"
                }`}
            >
                <FaWhatsapp />
                <span>{configCTA.textoCTA}</span>
            </a>
        )}
    </div>
);
