import { ArrowDown, ArrowRight } from "lucide-react";
import { Botao } from "../../../../componentes/ui/Botao/Botao";
import { Badge } from "../../../../componentes/ui/Badge/Badge";
import { Marquee } from "../../../../componentes/ui/Marquee/Marquee";
import { GaleriaProjetos } from "../../../../componentes/layout/GaleriaProjetos/GaleriaProjetos";
import { CTAQuemSomos } from "../../../../componentes/Compartilhados";
import { ctaQuemSomos } from "../../ctaQuemSomos";

export const HomePage = () => {
    return (
        <>
            <HeroSection />
            <MarqueeSection />
            <SobreMimSection />
            <MarqueeSection reverse />
            <PortfolioSection />
            {/* CTA final global com o texto do Ujhessie; id="contato" é o destino do link "Contatos" do menu */}
            <CTAQuemSomos id='contato' {...ctaQuemSomos} />
        </>
    );
};

// Hero Section
const HeroSection = () => {
    return (
        <section
            id='inicio'
            className='relative isolate flex h-svh min-h-160 w-full overflow-hidden bg-[#06010d]'
        >
            {/* Fundo full-bleed: colagem de projetos */}
            <img
                src='/ujhessie-hero-bg.png'
                alt=''
                aria-hidden='true'
                className='hero-fundo-assenta absolute inset-0 h-full w-full select-none object-cover object-center'
            />

            {/* Conteúdo ancorado no rodapé do hero */}
            <div className='absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-12 sm:pb-16 lg:px-6 lg:pb-[114px]'>
                {/* Título recortado pelo retrato: máscara sólida atrás, máscara vazada na frente */}
                <div className='relative w-fit'>
                    <div className='hero-titulo-mascara relative z-10'>
                        <h1 className='hero-titulo hero-titulo-assenta block'>
                            Jesse Rodrigues
                        </h1>
                    </div>

                    <div
                        aria-hidden='true'
                        className='hero-titulo-mascara hero-titulo-mascara-frente absolute inset-0 z-30'
                    >
                        <span className='hero-titulo hero-titulo-contorno hero-titulo-assenta block'>
                            Jesse Rodrigues
                        </span>
                    </div>
                </div>

                <p
                    className='hero-subtitulo hero-conteudo-assenta relative z-50 mt-3 max-w-[21rem] text-balance text-center text-cinza sm:max-w-none lg:mt-[9px]'
                    style={{ "--hero-atraso": "460ms" }}
                >
                    Tecnologia E Soluções Para Transformar Ideias Em Resultados.
                </p>

                <div
                    className='hero-conteudo-assenta relative z-50 mt-4 sm:mt-5 lg:mt-[19px]'
                    style={{ "--hero-atraso": "520ms" }}
                >
                    <a
                        href='#sobre-mim'
                        className='button-press inline-flex h-11 items-center gap-2.5 rounded-full bg-cinza pl-5 pr-3 font-titulo text-[13px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-white sm:h-12 sm:gap-3 sm:pl-6 sm:pr-4 sm:text-sm lg:h-[51px] lg:pl-6 lg:pr-4 lg:text-base'
                    >
                        <span>Ver mais</span>
                        <span
                            aria-hidden='true'
                            className='flex h-8 w-8 items-center justify-center lg:h-[35px] lg:w-[35px]'
                        >
                            <ArrowDown size={19} strokeWidth={2} />
                        </span>
                    </a>
                </div>
            </div>

            {/* Retrato: entre a cópia sólida e a vazada do título */}
            <img
                src='/ujhessie-hero-jesse.png'
                alt='Jesse Rodrigues'
                className='hero-retrato-assenta pointer-events-none absolute bottom-0 left-1/2 z-20 aspect-square w-[120vw] max-w-[min(92.5svh,560px)] -translate-x-1/2 select-none object-contain sm:w-[90vw] sm:max-w-[min(92.5svh,640px)] md:h-[min(92.5svh,758px)] md:w-auto md:max-w-none'
            />

            {/* Véu inferior do Figma */}
            <div
                aria-hidden='true'
                className='hero-gradiente pointer-events-none absolute inset-0 z-40'
            />
        </section>
    );
};

// MarqueeSection
const MarqueeSection = ({ reverse = false }) => {
    return (
        <Marquee
            reverse={reverse}
            className={
                reverse ? "marquee-ujhessie-escura" : "marquee-ujhessie-clara"
            }
        >
            <li>Desenvolvimento de sistemas</li>
            <li>Gestão de projetos</li>
            <li>Automações</li>
            <li>Negócios</li>
            <li>Criação de sites</li>
            <li>Soluções digitais</li>
            <li>APIs e integrações</li>
            <li>Landing pages</li>
            <li>Full-stack</li>
            <li>Otimização de performance</li>
        </Marquee>
    );
};

const SobreMimSection = () => {
    return (
        <section id='sobre-mim' className=' w-full  py-30'>
            <div className='mx-auto content-section flex-col flex  lg:grid grid-cols-2   items-center justify-between gap-8 lg:flex-row lg:gap-12'>
                <div className='div-img relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] p-1 h-full reveal'>
                    <img
                        src='/jesse.png'
                        alt='Jesse Rodrigues'
                        className='h-full w-full object-cover'
                    />
                </div>

                <div className='w-full '>
                    <div className='reveal'>
                        <Badge textoBadge='Sobre mim' variante='mono' />
                    </div>

                    <h2 className='reveal' style={{ "--reveal-i": 1 }}>
                        <span className='block'>
                            Desenvolvimento, automação e tecnologia aplicados a
                            <strong> problemas reais.</strong>
                        </span>
                    </h2>

                    <div
                        className='mt-6 space-y-5 text-base leading-snug text-zinc-200 sm:text-lg reveal'
                        style={{ "--reveal-i": 2 }}
                    >
                        <p>
                            Sou um profissional versátil, com experiência em
                            tecnologia, administração e design. Ao longo da
                            minha trajetória, desenvolvi mais de 200 projetos e
                            adquiri experiência com sistemas, sites, soluções
                            digitais, design, atendimento e organização de
                            processos.
                        </p>

                        <p>
                            Minha principal característica é a capacidade de
                            aprender e me adaptar rapidamente a diferentes
                            ambientes e desafios. Combino conhecimentos de
                            tecnologia e experiência administrativa para
                            encontrar soluções práticas, organizar processos e
                            tornar as atividades mais eficientes.
                        </p>

                        <p>
                            Busco oportunidades em que possa contribuir com
                            minhas diferentes habilidades, continuar aprendendo
                            e assumir novos desafios.
                        </p>
                    </div>

                    <div
                        className='mt-8 flex flex-wrap items-center gap-4 sm:gap-5 reveal'
                        style={{ "--reveal-i": 3 }}
                    >
                        <Botao tipoBotao='mono'>Meus trabalhos</Botao>
                        <Botao tipoBotao='secundario'>Mais sobre mim</Botao>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Portfólio — mesma seção da Web iNexus (Badge + h2 + GaleriaProjetos)
const PortfolioSection = () => {
    return (
        <section
            id='trabalhos'
            className='content-section py-20 lg:py-28 text-center'
        >
            <div className='max-w-2xl mx-auto reveal'>
                <Badge
                    textoBadge='Portfólio'
                    variante='mono'
                    className='justify-center'
                />
                <h2 className='mb-4'>Alguns dos trabalhos</h2>
                <p className='text-gray-400 mb-8'>
                    Uma amostra do que já construí. Cada projeto, um negócio
                    real com um problema real resolvido.
                </p>
            </div>

            <GaleriaProjetos limite={6} />

            <div className='mt-10 flex justify-center reveal'>
                <Botao
                    href='/portfolio'
                    tipoBotao='mono'
                    iconCTA={<ArrowRight className='w-4 h-4' />}
                >
                    VER TODOS OS TRABALHOS
                </Botao>
            </div>
        </section>
    );
};
