import {
    Award,
    ClipboardList,
    Code2,
    Download,
    Globe,
    GraduationCap,
    Languages,
    Mail,
    Palette,
} from "lucide-react";
import {
    FaLinkedinIn,
    FaWhatsapp,
} from "react-icons/fa";
import { Badge } from "../../../componentes/ui/Badge/Badge";
import { Botao } from "../../../componentes/ui/Botao/Botao";
import { CTAQuemSomos } from "../../../componentes/Compartilhados";
import { ctaQuemSomos } from "../ctaQuemSomos";
import {
    CURRICULO_NOME,
    CURRICULO_PDF,
    WHATSAPP_UJHESSIE,
    contatosSobre,
    cursos,
    experiencias,
    formacao,
    gruposFerramentas,
    idioma,
    paragrafosQuemSou,
} from "../dadosSobre";

const ICONES_CONTATO = {
    whatsapp: FaWhatsapp,
    email: Mail,
    linkedin: FaLinkedinIn,
    portfolio: Globe,
};

const ICONES_FERRAMENTAS = {
    codigo: Code2,
    design: Palette,
    gestao: ClipboardList,
};

const classeTituloSecao =
    "font-titulo text-xs font-medium uppercase tracking-[0.2em] text-white/45";
const classePilula =
    "inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/85 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white";
const classeIconeCartao =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white";

/* Página "Sobre mim" (/sobre): perfil completo, ferramentas, experiências,
   formação e currículo. Visual preto e branco do Ujhessie; imagens nas cores originais. */
export const SobrePage = () => {
    return (
        <>
            <HeroSobre />
            <SecaoQuemSou />
            <SecaoFerramentas />
            <SecaoExperiencia />
            <SecaoFormacao />
            <CTAQuemSomos {...ctaQuemSomos} />
        </>
    );
};

const HeroSobre = () => (
    <section className='hero-sobre-fundo relative isolate overflow-hidden bg-[#06010d] pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-28'>
        {/* Grade discreta que some nas bordas + brilho neutro no canto */}
        <div
            aria-hidden='true'
            className='hero-sobre-grade pointer-events-none absolute inset-0 -z-10'
        />
        <div
            aria-hidden='true'
            className='pointer-events-none absolute -top-40 right-[-12%] -z-10 h-[30rem] w-[30rem] rounded-full bg-white/[0.07] blur-3xl'
        />

        <div className='content-section relative'>
            <div className='reveal'>
                <Badge textoBadge='Sobre mim' variante='mono' />
            </div>

            <h1
                className='reveal max-w-4xl text-4xl sm:text-5xl lg:text-7xl'
                style={{ "--reveal-i": 1 }}
            >
                Muito prazer, sou o <strong>Jesse Rodrigues.</strong>
            </h1>

            <p
                className='reveal mt-6 max-w-2xl text-base text-gray-300 sm:text-lg'
                style={{ "--reveal-i": 2 }}
            >
                Profissional versátil com experiência em tecnologia,
                administração e design. Desenvolvo sites, sistemas e soluções
                digitais — e organizo processos para que tudo funcione na
                prática.
            </p>

            <div
                className='reveal mt-8 flex flex-col gap-4 sm:flex-row'
                style={{ "--reveal-i": 3 }}
            >
                <Botao
                    href={CURRICULO_PDF}
                    download={CURRICULO_NOME}
                    tipoBotao='mono'
                    iconCTA={<Download className='w-4 h-4' />}
                    className='w-full sm:w-auto'
                >
                    BAIXAR CURRÍCULO
                </Botao>
                <Botao
                    href={WHATSAPP_UJHESSIE}
                    target='_blank'
                    rel='noopener noreferrer'
                    tipoBotao='secundario'
                    iconCTA={<FaWhatsapp className='w-4 h-4' />}
                    className='w-full sm:w-auto'
                >
                    FALAR COMIGO
                </Botao>
            </div>
        </div>
    </section>
);

const SecaoQuemSou = () => (
    <section id='quem-sou' className='py-20 lg:py-28'>
        <div className='content-section grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14'>
            <div className='div-img reveal relative h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] p-1'>
                <img
                    src='/jesse.png'
                    alt='Jesse Rodrigues'
                    className='h-full w-full object-cover'
                />
            </div>

            <div>
                <div className='reveal'>
                    <Badge textoBadge='Quem sou' variante='mono' />
                </div>

                <h2 className='reveal' style={{ "--reveal-i": 1 }}>
                    Tecnologia, design e organização de
                    <strong> processos.</strong>
                </h2>

                <div
                    className='reveal mt-6 space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg'
                    style={{ "--reveal-i": 2 }}
                >
                    {paragrafosQuemSou.map((paragrafo) => (
                        <p key={paragrafo}>{paragrafo}</p>
                    ))}
                </div>

                <div
                    className='reveal mt-8'
                    style={{ "--reveal-i": 3 }}
                >
                    <h3 className={classeTituloSecao}>Contato</h3>
                    <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
                        {contatosSobre.map((contato) => {
                            const Icone =
                                ICONES_CONTATO[contato.icone] ?? Mail;

                            return (
                                <li key={contato.rotulo}>
                                    <a
                                        href={contato.href}
                                        target={
                                            contato.externo
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            contato.externo
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className='button-press group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-white/25 hover:bg-white/[0.06]'
                                    >
                                        <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/75 transition-colors group-hover:border-white/25 group-hover:text-white'>
                                            <Icone
                                                className='h-[18px] w-[18px]'
                                                aria-hidden='true'
                                            />
                                        </span>
                                        <span className='min-w-0'>
                                            <span className='block font-titulo text-[11px] font-medium uppercase tracking-[0.18em] text-white/45'>
                                                {contato.rotulo}
                                            </span>
                                            <span className='block break-words text-sm text-white/85 transition-colors group-hover:text-white sm:text-[15px]'>
                                                {contato.valor}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    </section>
);

const SecaoFerramentas = () => (
    <section
        id='ferramentas'
        className='border-y border-white/10 bg-[#0b0a11] py-20 lg:py-28'
    >
        <div className='content-section'>
            <div className='reveal max-w-2xl'>
                <Badge
                    textoBadge='Ferramentas e tecnologias'
                    variante='mono'
                />
                <h2>
                    O que eu uso para{" "}
                    <strong>tirar ideias do papel.</strong>
                </h2>
                <p className='mt-4 text-base text-gray-400 sm:text-lg'>
                    Ferramentas, tecnologias e habilidades que fazem parte do
                    meu dia a dia — do código ao design, da planilha à gestão
                    de projetos.
                </p>
            </div>

            <div className='mt-10 grid gap-5 lg:grid-cols-3'>
                {gruposFerramentas.map((grupo, i) => {
                    const Icone = ICONES_FERRAMENTAS[grupo.icone] ?? Code2;

                    return (
                        <article
                            key={grupo.titulo}
                            className='reveal flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7'
                            style={{ "--reveal-i": i }}
                        >
                            <div className='flex items-center gap-3'>
                                <span className={classeIconeCartao}>
                                    <Icone
                                        className='h-5 w-5'
                                        aria-hidden='true'
                                    />
                                </span>
                                <h3 className='font-titulo text-lg font-bold text-white'>
                                    {grupo.titulo}
                                </h3>
                            </div>
                            <p className='mt-4 text-sm leading-relaxed text-gray-400'>
                                {grupo.descricao}
                            </p>
                            <ul
                                className='mt-5 flex flex-wrap gap-2'
                                aria-label={`${grupo.titulo}: ferramentas e habilidades`}
                            >
                                {grupo.itens.map((item) => (
                                    <li key={item} className={classePilula}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    );
                })}
            </div>
        </div>
    </section>
);

const SecaoExperiencia = () => (
    <section id='experiencia' className='py-20 lg:py-28'>
        <div className='content-section'>
            <div className='reveal max-w-2xl'>
                <Badge
                    textoBadge='Experiência profissional'
                    variante='mono'
                />
                <h2>
                    Da administração ao <strong>desenvolvimento.</strong>
                </h2>
                <p className='mt-4 text-base text-gray-400 sm:text-lg'>
                    Passagens por atendimento, rotinas administrativas e
                    oficina — hoje somadas ao trabalho como freelancer em
                    tecnologia e design.
                </p>
            </div>

            <ol className='mt-10'>
                {experiencias.map((experiencia, i) => (
                    <li
                        key={experiencia.empresa}
                        className='reveal flex gap-5 pb-6 last:pb-0 sm:gap-6'
                        style={{ "--reveal-i": i }}
                    >
                        {/* Marcador da linha do tempo */}
                        <div
                            aria-hidden='true'
                            className='flex w-3.5 shrink-0 flex-col items-center'
                        >
                            <span
                                className={`mt-8 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                                    experiencia.atual
                                        ? "border-white bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.14)]"
                                        : "border-white/60 bg-[#06010d]"
                                }`}
                            />
                            {i < experiencias.length - 1 && (
                                <span className='mt-2 w-px flex-1 bg-white/10' />
                            )}
                        </div>

                        <article className='min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 sm:p-7'>
                            <span className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-titulo text-xs font-medium uppercase tracking-[0.18em] text-white/70'>
                                {experiencia.atual && (
                                    <span
                                        aria-hidden='true'
                                        className='h-1.5 w-1.5 rounded-full bg-white'
                                    />
                                )}
                                {experiencia.periodo}
                            </span>
                            <h3 className='mt-4 font-titulo text-lg font-bold leading-snug text-white sm:text-xl'>
                                {experiencia.cargo}
                            </h3>
                            <p className='mt-1 text-sm font-medium text-white/65 sm:text-base'>
                                {experiencia.empresa}
                            </p>
                            <p className='mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base'>
                                {experiencia.descricao}
                            </p>
                        </article>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

const SecaoFormacao = () => (
    <section
        id='formacao'
        className='border-y border-white/10 bg-[#0b0a11] py-20 lg:py-28'
    >
        <div className='content-section'>
            <div className='reveal max-w-2xl'>
                <Badge
                    textoBadge='Formação, cursos e idioma'
                    variante='mono'
                />
                <h2>
                    Base acadêmica e <strong>aprendizado contínuo.</strong>
                </h2>
            </div>

            <div className='mt-10 grid gap-5 lg:grid-cols-5'>
                <div className='flex flex-col gap-5 lg:col-span-2'>
                    {/* Formação acadêmica */}
                    <article className='reveal flex flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7'>
                        <div className='flex items-center gap-3'>
                            <span className={classeIconeCartao}>
                                <GraduationCap
                                    className='h-5 w-5'
                                    aria-hidden='true'
                                />
                            </span>
                            <h3 className='font-titulo text-lg font-bold text-white'>
                                Formação acadêmica
                            </h3>
                        </div>
                        <p className='mt-5 text-base font-medium text-white sm:text-lg'>
                            {formacao.curso}
                        </p>
                        <p className='mt-1 text-sm text-zinc-300 sm:text-base'>
                            {formacao.instituicao}
                        </p>
                        <span className='mt-4 inline-flex w-fit items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-titulo text-xs font-medium uppercase tracking-[0.16em] text-white/65'>
                            {formacao.situacao}
                        </span>
                    </article>

                    {/* Idioma */}
                    <article
                        className='reveal flex flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7'
                        style={{ "--reveal-i": 1 }}
                    >
                        <div className='flex items-center gap-3'>
                            <span className={classeIconeCartao}>
                                <Languages
                                    className='h-5 w-5'
                                    aria-hidden='true'
                                />
                            </span>
                            <h3 className='font-titulo text-lg font-bold text-white'>
                                Idioma
                            </h3>
                        </div>
                        <div className='mt-5 flex flex-wrap items-center justify-between gap-3'>
                            <span className='text-base font-medium text-white sm:text-lg'>
                                {idioma.nome}
                            </span>
                            <span className='inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/85'>
                                {idioma.nivel}
                            </span>
                        </div>
                    </article>
                </div>

                {/* Cursos */}
                <article
                    className='reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 lg:col-span-3'
                    style={{ "--reveal-i": 2 }}
                >
                    <div className='flex items-center gap-3'>
                        <span className={classeIconeCartao}>
                            <Award
                                className='h-5 w-5'
                                aria-hidden='true'
                            />
                        </span>
                        <h3 className='font-titulo text-lg font-bold text-white'>
                            Cursos
                        </h3>
                    </div>
                    <ul className='mt-6 space-y-4'>
                        {cursos.map((curso) => (
                            <li
                                key={curso.titulo}
                                className='flex items-start gap-3 border-b border-white/10 pb-4 last:border-b-0 last:pb-0'
                            >
                                <span
                                    aria-hidden='true'
                                    className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70'
                                />
                                <div>
                                    <p className='text-base font-medium text-white'>
                                        {curso.titulo}
                                    </p>
                                    {curso.descricao && (
                                        <p className='mt-0.5 text-sm leading-relaxed text-zinc-400'>
                                            {curso.descricao}
                                        </p>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </article>
            </div>

            {/* Chamada para baixar o currículo */}
            <div className='reveal mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-7 md:flex-row md:items-center'>
                <div>
                    <h3 className='font-titulo text-xl font-bold text-white'>
                        Currículo completo em PDF
                    </h3>
                    <p className='mt-1 text-sm leading-relaxed text-zinc-400 sm:text-base'>
                        Baixe o arquivo com todas as experiências, cursos e
                        habilidades.
                    </p>
                </div>
                <Botao
                    href={CURRICULO_PDF}
                    download={CURRICULO_NOME}
                    tipoBotao='mono'
                    iconCTA={<Download className='w-4 h-4' />}
                    className='w-full shrink-0 sm:w-auto'
                >
                    BAIXAR CURRÍCULO
                </Botao>
            </div>
        </div>
    </section>
);
