import { Badge } from "../../../../componentes/ui/Badge/Badge";
import { Botao } from "../../../../componentes/ui/Botao/Botao";

export const HeroSection = () => {
    return (
        <section className='relative overflow-hidden pt-24 sm:pt-28 lg:pt-[134px] pb-0 bg-[url(/bg.png)] bg-cover bg-center'>
            {/* Véu escuro sobre a foto de fundo */}
            <div className='scrim absolute inset-0 z-0' />

            <div className='content-section relative z-10'>
                <div className='max-w-[826px] mx-auto text-center flex flex-col items-center'>
                    <div className='hero-entrada'>
                        <Badge textoBadge='SOLUÇÕES DIGITAIS PARA O SEU NEGÓCIO' />
                    </div>

                    <h1
                        className='text-3xl sm:text-5xl lg:text-[60px] uppercase font-bold font-titulo leading-none tracking-[-0.025em] text-white mb-6 hero-entrada'
                        style={{ "--reveal-i": 1 }}
                    >
                        Tecnologia que faz sentido para o seu negócio.
                    </h1>

                    <p
                        className='font-corpo text-base sm:text-lg text-[#D1D5DC] leading-[1.625] max-w-[826px] mb-6 hero-entrada'
                        style={{ "--reveal-i": 2 }}
                    >
                        Criamos sites, sistemas e soluções visuais para ajudar
                        seu negócio a melhorar sua presença e seus resultados no
                        digital.
                    </p>

                    <div
                        className='flex justify-center w-full sm:w-auto hero-entrada'
                        style={{ "--reveal-i": 3 }}
                    >
                        <Botao
                            href='https://wa.me/5598988740103'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Vamos conversar sobre seu projeto? — abre o WhatsApp'
                            className='!rounded-full !px-7 sm:!px-8 !py-4 sm:!py-6 !text-sm sm:!text-lg !leading-5 !tracking-[0.04em]'
                        >
                            Vamos conversar sobre seu projeto?
                        </Botao>
                    </div>
                </div>
            </div>

            {/* Galeria curva de robôs futuristas */}
            <div className='relative z-[5] -mt-6 sm:-mt-16 lg:-mt-[115px] flex justify-center pointer-events-none select-none hero-galeria-entrada'>
                <img
                    src='/galeria-robos-hero.png'
                    alt='Galeria curva de robôs futuristas'
                    width={2172}
                    height={724}
                    className='w-[175vw] sm:w-[155vw] lg:w-[2310px] max-w-none h-auto shrink-0'
                />
            </div>
        </section>
    );
};
