import { Sparkles } from "lucide-react";

export const Badge = ({
    textoBadge = "BEM VINDOS!",
    variante = "padrao",
    className = "",
    uppercase = true,
}) => {
    const variantes = {
        padrao: "border-roxo-principal/50 bg-roxo-principal/15 text-[#d28bff]",
        branco: "border-white/30 bg-white/10 text-white",
        mono: "border-white/25 bg-white/5 text-white/85",
    };

    const estiloVariante = variantes[variante] ?? variantes.padrao;

    return (
        <span
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border font-corpo font-semibold text-sm tracking-wider mb-4 ${
                uppercase ? "uppercase" : ""
            } ${estiloVariante} ${className}`}
        >
            <Sparkles className='w-4 h-4 shrink-0' />
            {textoBadge}
        </span>
    );
};
