import { Link } from "react-router-dom";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { ArrowUp, Mail } from "lucide-react";

const linksNavegacao = [
    { texto: "Início", href: "/#inicio" },
    { texto: "Quem eu sou", href: "/sobre" },
    { texto: "Meus trabalhos", href: "/portfolio" },
    { texto: "Contatos", href: "/#contato" },
];

const contato = {
    whatsapp: "https://wa.me/5598988740103",
    whatsappTexto: "(98) 98874-0103",
    email: "mailto:juniorrodrigues4502@gmail.com",
    emailTexto: "juniorrodrigues4502@gmail.com",
    linkedin: "https://www.linkedin.com/in/jesserodrigues4502",
    linkedinTexto: "in/jesserodrigues4502",
};

const classeLink =
    "button-press inline-flex items-center text-sm text-white/65 transition-colors hover:text-white sm:text-base";

const classeIcone =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/70 transition-colors group-hover:border-white/25 group-hover:bg-white/[0.06] group-hover:text-white";

const classeTitulo =
    "font-titulo text-xs font-medium uppercase leading-none tracking-[0.2em] text-white/45";

export const Footer = () => {
    const ano = new Date().getFullYear();

    const voltarAoTopo = () => {
        const reduzirMovimento = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reduzirMovimento ? "auto" : "smooth",
        });
    };

    return (
        <footer className='footer-ujhessie w-full border-t border-white/10 bg-[#06010d] text-white'>
            <div className='content-section py-14 sm:py-16 lg:py-20'>
                <div className='grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-12'>
                    {/* Marca */}
                    <div>
                        <Link
                            to='/'
                            aria-label='Ujhessie — voltar para a página inicial'
                            className='button-press inline-flex rounded-sm'
                        >
                            <img
                                src='/ujhessie-logo.svg'
                                alt='Ujhessie'
                                className='h-6 w-auto object-contain sm:h-7'
                            />
                        </Link>
                        <p className='mt-5 max-w-sm text-sm leading-relaxed text-white/60 sm:text-base'>
                            Tecnologia e soluções para transformar ideias em
                            resultados.
                        </p>
                    </div>

                    {/* Navegação */}
                    <nav aria-label='Navegação do rodapé'>
                        <h3 className={classeTitulo}>Navegação</h3>
                        <ul className='mt-5 space-y-3'>
                            {linksNavegacao.map((item) => (
                                <li key={item.texto}>
                                    <Link
                                        to={item.href}
                                        className={classeLink}
                                    >
                                        {item.texto}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contato */}
                    <div>
                        <h3 className={classeTitulo}>Contato</h3>
                        <ul className='mt-5 space-y-3'>
                            <li>
                                <a
                                    href={contato.whatsapp}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='button-press group inline-flex items-center gap-3 rounded-lg'
                                >
                                    <span className={classeIcone}>
                                        <FaWhatsapp
                                            className='h-4 w-4'
                                            aria-hidden='true'
                                        />
                                    </span>
                                    <span className='text-sm text-white/65 transition-colors group-hover:text-white sm:text-base'>
                                        {contato.whatsappTexto}
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={contato.email}
                                    className='button-press group inline-flex items-start gap-3 rounded-lg text-left'
                                >
                                    <span className={classeIcone}>
                                        <Mail
                                            className='h-4 w-4'
                                            aria-hidden='true'
                                        />
                                    </span>
                                    <span className='min-w-0 break-all pt-1.5 text-sm text-white/65 transition-colors group-hover:text-white sm:pt-2 sm:text-base'>
                                        {contato.emailTexto}
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={contato.linkedin}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='button-press group inline-flex items-center gap-3 rounded-lg'
                                >
                                    <span className={classeIcone}>
                                        <FaLinkedinIn
                                            className='h-4 w-4'
                                            aria-hidden='true'
                                        />
                                    </span>
                                    <span className='text-sm text-white/65 transition-colors group-hover:text-white sm:text-base'>
                                        {contato.linkedinTexto}
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Barra inferior */}
            <div className='border-t border-white/10'>
                <div className='content-section flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center'>
                    <p className='text-xs text-white/45 sm:text-sm'>
                        © {ano} Jesse Rodrigues. Todos os direitos reservados.
                    </p>
                    <button
                        type='button'
                        onClick={voltarAoTopo}
                        className='button-press group inline-flex items-center gap-2 font-titulo text-xs font-medium uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-white sm:text-[13px]'
                    >
                        Voltar ao topo
                        <ArrowUp
                            className='h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5'
                            aria-hidden='true'
                        />
                    </button>
                </div>
            </div>
        </footer>
    );
};
