import { Badge } from "./ui/Badge/Badge";
import { Botao } from "./ui/Botao/Botao";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP = "https://wa.me/5598988740103";

/* CTA final compartilhado: Home, Serviços, Quem Somos e Portfólio.
   As props são opcionais — o padrão é o texto da Web iNexus. */
export const CTAQuemSomos = ({
    id,
    variante = "padrao",
    badge = "Vamos construir juntos",
    titulo = "Precisa de um projeto personalizado?",
    texto = "Conte o que você tem em mente. A gente entende o seu negócio e mostra o caminho — sem enrolação e sem compromisso.",
    textoBotao = "FALAR NO WHATSAPP",
}) => {
    const mono = variante === "mono";

    return (
    <section id={id} className='py-20 lg:py-28 bg-preto-escuro'>
        <div className='content-section'>
            <div className={`relative overflow-hidden rounded-3xl sm:rounded-[36px] p-8 sm:p-14 lg:p-16 text-center reveal ${mono ? "cta-mono" : "grad-cta sombra-cta"}`}>
                <div className='absolute -top-16 -left-16 w-64 h-64 bg-white/15 blur-3xl rounded-full pointer-events-none' />
                <div className='absolute -bottom-20 -right-16 w-72 h-72 bg-black/25 blur-3xl rounded-full pointer-events-none' />

                <div className='relative'>
                    <Badge
                        variante='branco'
                        uppercase={false}
                        className='justify-center'
                        textoBadge={badge}
                    />
                    <h2 className='text-white mb-4'>{titulo}</h2>
                    <p className='text-white/85 max-w-2xl mx-auto mb-8'>
                        {texto}
                    </p>
                    <div className='flex justify-center'>
                        <Botao
                            href={WHATSAPP}
                            tipoBotao={mono ? "mono" : "branco"}
                            target='_blank'
                            rel='noopener noreferrer'
                            iconCTA={<FaWhatsapp className='w-4 h-4' />}
                            className={
                                mono
                                    ? "w-full sm:w-auto"
                                    : "w-full sm:w-auto !text-[#7b1fe1] hover:!text-[#6510c4]"
                            }
                        >
                            {textoBotao}
                        </Botao>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

/* Molde dos heroes internos.
   Padrão (Web iNexus): bg.png + scrim + brilhos roxos + destaque roxo.
   Variante mono (Ujhessie): fundo escuro com grade e brilho neutro,
   badge mono e destaque prata — classes no CSS do site. */
export const HeroInterno = ({
    badge,
    titulo,
    destaque,
    paragrafo,
    acoes,
    extras,
    brilhos = true,
    variante = "padrao",
}) => {
    const mono = variante === "mono";

    return (
        <section
            className={`relative overflow-hidden ${
                mono
                    ? "hero-mono-fundo isolate bg-[#06010d] pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-28"
                    : "pt-28 pb-20 lg:pt-36 lg:pb-28 bg-[url(/bg.png)] bg-cover bg-center"
            }`}
        >
            {mono ? (
                <>
                    <div
                        aria-hidden='true'
                        className='hero-mono-grade pointer-events-none absolute inset-0 -z-10'
                    />
                    {brilhos && (
                        <div
                            aria-hidden='true'
                            className='pointer-events-none absolute -top-40 right-[-12%] -z-10 h-[30rem] w-[30rem] rounded-full bg-white/[0.07] blur-3xl'
                        />
                    )}
                </>
            ) : (
                <>
                    <div className='scrim absolute inset-0' />
                    {brilhos && (
                        <>
                            <div className='absolute -top-24 -right-24 w-96 h-96 bg-roxo-principal/20 blur-3xl rounded-full pointer-events-none' />
                            <div className='absolute -bottom-24 -left-24 w-96 h-96 bg-roxo-escuro/20 blur-3xl rounded-full pointer-events-none' />
                        </>
                    )}
                </>
            )}

            <div className='content-section relative'>
                <Badge
                    textoBadge={badge}
                    variante={mono ? "mono" : "padrao"}
                />
                <h1 className='text-4xl sm:text-5xl lg:text-7xl max-w-4xl mb-6 reveal'>
                    {titulo}{" "}
                    <span
                        className={
                            mono ? "grad-texto-hero-mono" : "grad-texto-hero"
                        }
                    >
                        {destaque}
                    </span>
                </h1>
                <p
                    className='text-gray-300 max-w-2xl text-base sm:text-lg reveal'
                    style={{ "--reveal-i": 1 }}
                >
                    {paragrafo}
                </p>
                {acoes && (
                    <div
                        className='flex flex-col sm:flex-row gap-4 mt-8 reveal'
                        style={{ "--reveal-i": 2 }}
                    >
                        {acoes}
                    </div>
                )}
                {extras && (
                    <div className='mt-10 reveal' style={{ "--reveal-i": 3 }}>
                        {extras}
                    </div>
                )}
            </div>
        </section>
    );
};

/* Ícone de seta usado nos CTAs internos */
export const SetaCTA = () => <ArrowRight className='w-5 h-5 text-white' />;
