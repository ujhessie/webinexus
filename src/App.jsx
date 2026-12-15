import React, { useLayoutEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { ProjetosProvider } from "./contexts/ProjetosProvider.jsx";
import { rotasUjhessie } from "./sites/ujhessie/routes.jsx";
import { rotasWebInexus } from "./sites/webinexus/routes.jsx";
import { rotasAdmin_local } from "./sites/admin_local/routes.jsx";
import { rotasDesignSystem } from "./sites/design_system/routes.jsx";
import { SeletorSiteLocal } from "./componentes/ui/SeletorSiteLocal.jsx";
import { configWebInexus } from "./sites/webinexus/config.js";
import { configUjhessie } from "./sites/ujhessie/config.js";
import { configAdminLocal } from "./sites/admin_local/config.js";
import { configDesignSystem } from "./sites/design_system/config.js";

const rotasProducao = {
    "ujhessie.vercel.app": rotasUjhessie,
    "webinexus.vercel.app": rotasWebInexus,
};

const rotasDisponiveis = {
    webinexus: rotasWebInexus,
    ujhessie: rotasUjhessie,
    admin_local: rotasAdmin_local,
    design_system: rotasDesignSystem,
};

// Nome do site em produção (domínio → data-site no body, usado pelo CSS de cada site)
const sitesProducao = {
    "ujhessie.vercel.app": "ujhessie",
    "webinexus.vercel.app": "webinexus",
};

// Título da aba e favicon de cada site (editáveis em src/sites/<site>/config.js)
const configsSites = {
    webinexus: configWebInexus,
    ujhessie: configUjhessie,
    admin_local: configAdminLocal,
    design_system: configDesignSystem,
};

// Atualiza (ou cria) a tag <link rel="icon"> do index.html com o favicon do site ativo
const atualizarFavicon = (href) => {
    let link = document.querySelector('link[rel~="icon"]');
    if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
    }
    link.type = href.endsWith(".svg") ? "image/svg+xml" : "image/png";
    link.href = href;
};

export const App = () => {
    // Em desenvolvimento (inclusive acessando pelo IP da rede local, ex.: celular),
    // usa o seletor de sites. Em produção, o domínio decide o site.
    const ehAmbienteLocal =
        import.meta.env.DEV ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";

    // Recupera o último site ativo salvo no localStorage (padrão: admin_local)
    const [siteLocalAtivo, setSiteLocalAtivo] = useState(() => {
        return localStorage.getItem("site_local_ativo") || "admin_local";
    });

    const trocarSiteLocal = (novoSite) => {
        setSiteLocalAtivo(novoSite);
        localStorage.setItem("site_local_ativo", novoSite);
    };

    // Define o roteador ativo: se estiver em produção pelo domínio, usa a rota correspondente.
    // Se for localhost, usa a escolha dinâmica do seletor.
    const router = ehAmbienteLocal
        ? rotasDisponiveis[siteLocalAtivo] || rotasWebInexus
        : rotasProducao[window.location.hostname] || rotasWebInexus;

    // Marca no body qual site está ativo. O CSS de cada site só vale dentro do seu data-site.
    const nomeSiteAtivo = ehAmbienteLocal
        ? rotasDisponiveis[siteLocalAtivo]
            ? siteLocalAtivo
            : "webinexus"
        : sitesProducao[window.location.hostname] || "webinexus";

    // Marca o site ativo no body (CSS) e aplica o título da aba e o favicon do site
    useLayoutEffect(() => {
        document.body.dataset.site = nomeSiteAtivo;

        const config = configsSites[nomeSiteAtivo] || configWebInexus;
        document.title = config.titulo;
        atualizarFavicon(config.favicon);
    }, [nomeSiteAtivo]);

    return (
        <ProjetosProvider>
            <RouterProvider
                router={router}
                key={
                    ehAmbienteLocal ? siteLocalAtivo : window.location.hostname
                }
            />
            {ehAmbienteLocal && (
                <SeletorSiteLocal
                    siteAtivo={siteLocalAtivo}
                    aoTrocarSite={trocarSiteLocal}
                />
            )}
        </ProjetosProvider>
    );
};

export default App;
