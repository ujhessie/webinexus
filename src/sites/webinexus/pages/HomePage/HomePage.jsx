import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    MonitorSmartphone,
    Palette,
    Search,
    Settings2,
} from "lucide-react";
import { Badge } from "../../../../componentes/ui/Badge/Badge";
import { GaleriaProjetos } from "../../../../componentes/layout/GaleriaProjetos/GaleriaProjetos";
import { Botao } from "../../../../componentes/ui/Botao/Botao";
import { HeroSection } from "./HeroSection";

export const HomePage = () => {
    return (
        <>
            <HeroSection />
            <OQueOferecemosSection />
            <PortfolioSection />
        </>
    );
};

const OQueOferecemosSection = () => (
    <section className='py-16 lg:py-24 bg-preto-escuro'>
        <div className='content-section'>
            <div className='max-w-3xl mx-auto text-center reveal'>
                <Badge
                    textoBadge='O QUE OFERECEMOS'
                    className='justify-center'
                />
                <h2>Soluções que resolvem o seu dia a dia</h2>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-12 lg:mt-16'>
                {/* Card 1: Criação de Sites */}
                <div
                    className='reveal group relative overflow-hidden rounded-2xl bg-white p-7 sm:p-10 min-h-[271px] flex items-center hover:-translate-y-1 transition-transform duration-300'
                    style={{ "--reveal-i": 0 }}
                >
                    <div className='relative z-10 max-w-[285px]'>
                        <span className='w-12 h-12 rounded-xl bg-roxo-principal/10 text-roxo-claro flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105'>
                            <MonitorSmartphone className='w-6 h-6' />
                        </span>
                        <h3 className='font-titulo font-bold text-xl text-preto-escuro mb-2'>
                            Criação de Sites
                        </h3>
                        <p className='text-sm text-black/80 leading-snug'>
                            Sites profissionais e institucionais, feitos para
                            valorizar o seu negócio e transformar visitantes em
                            clientes.
                        </p>
                    </div>

                    <img
                        src='/servicos/criacao-de-sites.png'
                        alt=''
                        aria-hidden='true'
                        className='reveal-mockup hidden sm:block absolute left-[48%] lg:left-[47%] top-2 w-[430px] max-w-none h-auto pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.03]'
                    />
                </div>

                {/* Card 2: Presença no Google */}
                <div
                    className='reveal group rounded-2xl bg-preto-fosco p-7 sm:p-10 min-h-[271px] flex flex-col justify-center hover:-translate-y-1 transition-[transform,background-color] duration-300 hover:bg-[#1c1d2e]'
                    style={{ "--reveal-i": 1 }}
                >
                    <span className='w-12 h-12 rounded-xl bg-roxo-principal/10 text-roxo-claro flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105'>
                        <Search className='w-6 h-6' />
                    </span>
                    <h3 className='font-titulo font-bold text-xl text-white mb-2'>
                        Presença no Google
                    </h3>
                    <p className='text-sm text-[#D1D5DC] leading-snug max-w-[300px]'>
                        Colocamos o seu negócio onde as pessoas procuram, para
                        você ser encontrado antes do concorrente.
                    </p>
                </div>

                {/* Card 3: Sistemas sob medida */}
                <div
                    className='reveal group relative overflow-hidden rounded-2xl p-7 sm:p-10 min-h-[271px] flex items-center hover:-translate-y-1 transition-transform duration-300'
                    style={{ "--reveal-i": 2 }}
                >
                    <img
                        src='/servicos/sistemas-bg.png'
                        alt=''
                        aria-hidden='true'
                        className='absolute inset-0 w-full h-full object-cover pointer-events-none select-none'
                    />
                    <div
                        aria-hidden='true'
                        className='absolute inset-0'
                        style={{
                            backgroundImage:
                                "linear-gradient(254.31deg, rgba(212, 175, 55, 0.22) 0%, rgba(0, 0, 0, 0.84) 59.6%)",
                        }}
                    />

                    <div className='relative z-10 max-w-[290px]'>
                        <span className='w-12 h-12 rounded-xl bg-roxo-principal/10 text-roxo-claro flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105'>
                            <Settings2 className='w-6 h-6' />
                        </span>
                        <h3 className='font-titulo font-bold text-xl text-white mb-2'>
                            Sistemas sob medida
                        </h3>
                        <p className='text-sm text-[#D1D5DC] leading-snug'>
                            Ferramentas que organizam a sua rotina:
                            agendamentos, pedidos, automações e mais.
                        </p>
                    </div>

                    <img
                        src='/servicos/sistemas-mockup.png'
                        alt=''
                        aria-hidden='true'
                        className='reveal-mockup hidden sm:block absolute right-6 lg:right-10 top-3.5 w-[160px] lg:w-[181px] h-auto rounded-lg shadow-2xl pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.03]'
                    />
                </div>

                {/* Card 4: Design */}
                <div
                    className='reveal group relative overflow-hidden rounded-2xl p-7 sm:p-10 min-h-[271px] flex items-center hover:-translate-y-1 transition-transform duration-300'
                    style={{ "--reveal-i": 3 }}
                >
                    <img
                        src='/servicos/design-bg.jpg'
                        alt=''
                        aria-hidden='true'
                        className='absolute inset-0 w-full h-full object-cover pointer-events-none select-none'
                    />
                    <div
                        aria-hidden='true'
                        className='absolute inset-0 bg-black/68'
                    />

                    <div className='relative z-10 max-w-[300px]'>
                        <span className='w-12 h-12 rounded-xl bg-roxo-principal/10 text-roxo-claro flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105'>
                            <Palette className='w-6 h-6' />
                        </span>
                        <h3 className='font-titulo font-bold text-xl text-white mb-2'>
                            Design
                        </h3>
                        <p className='text-sm text-[#D1D5DC] leading-snug'>
                            Identidade visual e peças que dão à sua marca uma
                            cara profissional e memorável.
                        </p>
                    </div>
                </div>
            </div>

            <Link
                to='/servicos'
                className='reveal group mt-12 lg:mt-16 block p-6 sm:p-7 rounded-2xl grad-btn transition-colors duration-300'
            >
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                    <div>
                        <h3 className='text-white font-titulo font-bold text-base mb-1'>
                            Ver todos os serviços
                        </h3>
                        <p className='text-white/80 text-sm'>
                            Conheça tudo o que podemos construir para o seu
                            negócio.
                        </p>
                    </div>
                    <span className='inline-flex items-center gap-2.5 text-white font-titulo font-bold text-sm tracking-wider uppercase shrink-0'>
                        Explorar
                        <ArrowUpRight className='w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1' />
                    </span>
                </div>
            </Link>
        </div>
    </section>
);

const PortfolioSection = () => (
    <section className='content-section py-20 lg:py-28 text-center'>
        <div className='max-w-2xl mx-auto reveal'>
            <Badge textoBadge='Portfólio' className='justify-center' />
            <h2 className='mb-4'>Alguns dos trabalhos</h2>
            <p className='text-gray-400 mb-8'>
                Uma amostra do que já construímos. Cada projeto, um negócio
                real com um problema real resolvido.
            </p>
        </div>

        <div className='lg:hidden reveal' style={{ "--reveal-i": 1 }}>
            <GaleriaProjetos limite={4} />
        </div>
        <div className='hidden lg:block reveal' style={{ "--reveal-i": 1 }}>
            <GaleriaProjetos limite={6} />
        </div>

        <div className='mt-8 flex justify-center reveal'>
            <Botao href='/portfolio' tipoBotao='secundario'>
                VER TODOS OS TRABALHOS
                <ArrowRight className='w-5 h-5' />
            </Botao>
        </div>
    </section>
);
