// ============================================
// PORTFOLIO CONTENT — única fuente (EN/ES)
// Todo texto visible es { en, es }. main.js resuelve el idioma.
// Enfoque: vender servicios de consultoría, no describir tareas.
// ============================================

const portfolioConfig = {
    languages: ["en", "es"],
    defaultLanguage: "en",

    links: {
        linkedin: "https://www.linkedin.com/in/rigoqe/",
        github: "https://github.com/Rodriqe",
        // CTA "Consultar por esto" de cada servicio. Hoy LinkedIn; con dominio propio: mailto:/formulario/Calendly.
        order: "https://www.linkedin.com/in/rigoqe/"
    },


    strings: {
        "meta.title": { en: "Rodrigo Quintanilla — Azure Solutions Architect & Microsoft Fabric consultant", es: "Rodrigo Quintanilla — Arquitecto de soluciones Azure y consultor Microsoft Fabric" },
        "meta.description": { en: "Azure and Microsoft Fabric consulting from Santiago, Chile. Platform assessments, migration planning and capacity sizing backed by usage data and clear recommendations.", es: "Consultoría Azure y Microsoft Fabric desde Santiago, Chile. Diagnóstico de plataformas, planificación de migraciones y dimensionamiento con datos de consumo real." },
        "skip": { en: "Skip to content", es: "Saltar al contenido" },
        "nav.services": { en: "Services", es: "Servicios" },
        "nav.approach": { en: "How I work", es: "Cómo trabajo" },
        "nav.credentials": { en: "Credentials", es: "Credenciales" },
        "nav.contact": { en: "Contact", es: "Contacto" },
        "nav.cta": { en: "Let's talk", es: "Hablemos" },
        "lang.switch": { en: "Cambiar a español", es: "Switch to English" },

        "hero.eyebrow": { en: "Azure Solutions Architect Expert · Santiago, Chile", es: "Azure Solutions Architect Expert · Santiago, Chile" },
        "hero.h1.a": { en: "Rodrigo Quintanilla", es: "Rodrigo Quintanilla" },
        "hero.h1.b": { en: "Azure architecture", es: "Arquitectura Azure" },
        "hero.h1.c": { en: "& Microsoft Fabric consulting", es: "y consultoría Microsoft Fabric" },
        "hero.lead": { en: "I assess data platforms, plan migrations and size capacity using real usage data. With more than five years of Azure experience, I turn technical findings into clear priorities for your team. Every engagement starts with a read-only assessment; changes require your approval.", es: "Evalúo plataformas de datos, planifico migraciones y dimensiono capacidades con datos de consumo real. Con más de cinco años de experiencia en Azure, traduzco los hallazgos técnicos en prioridades claras para tu equipo. Primero evalúo sin modificar tu entorno; los cambios requieren tu aprobación." },
        "hero.cta": { en: "Explore services", es: "Ver servicios" },
        "hero.cta2": { en: "Talk on LinkedIn", es: "Hablemos por LinkedIn" },
        "hero.card.role": { en: "Azure Solutions Architect Expert", es: "Azure Solutions Architect Expert" },
        "hero.card.based": { en: "Santiago, Chile · working remotely with LATAM & US teams", es: "Santiago, Chile · trabajo remoto con equipos de LATAM y EE. UU." },
        "proof.certs": { en: "Microsoft certifications", es: "certificaciones Microsoft" },
        "proof.years": { en: "years on Azure", es: "años en Azure" },
        "proof.sectors": { en: "industries served", es: "industrias atendidas" },
        "proof.apps": { en: "apps live on the App Store", es: "apps publicadas en el App Store" },

        "services.eyebrow": { en: "Services", es: "Servicios" },
        "services.title": { en: "A clear plan for your next platform decision.", es: "Un plan claro para tu próxima decisión tecnológica." },
        "services.subtitle": { en: "From an initial assessment to implementation support. We agree on scope, deliverables and timing before work begins.", es: "Desde el diagnóstico inicial hasta el acompañamiento en la implementación. Acordamos el alcance, los entregables y los plazos antes de comenzar." },
        "services.cta": { en: "Discuss this service", es: "Consultar este servicio" },

        "approach.eyebrow": { en: "How I work", es: "Cómo trabajo" },
        "approach.title": { en: "Assess first. Decide with evidence.", es: "Primero evaluar. Después decidir con evidencia." },
        "approach.subtitle": { en: "Four steps to understand your platform, prioritize risks and agree on a plan. You approve any changes before implementation.", es: "Cuatro pasos para conocer tu plataforma, priorizar riesgos y acordar un plan. Tú apruebas cualquier cambio antes de su implementación." },

        "guarantees.title": { en: "What you can count on", es: "Con qué puedes contar" },

        "sectors.eyebrow": { en: "Experience", es: "Experiencia" },
        "sectors.title": { en: "Industries I have worked with", es: "Industrias en las que he trabajado" },

        "credentials.eyebrow": { en: "Credentials", es: "Credenciales" },
        "credentials.title": { en: "Certifications and published products.", es: "Certificaciones y productos publicados." },
        "credentials.subtitle": { en: "Microsoft certifications in architecture, data and administration, complemented by native Apple apps I design, develop and maintain.", es: "Certificaciones Microsoft en arquitectura, datos y administración, junto con aplicaciones nativas para Apple que diseño, desarrollo y mantengo." },
        "credentials.more": { en: "Show all {{n}} certifications", es: "Ver las {{n}} certificaciones" },
        "credentials.less": { en: "Show fewer", es: "Ver menos" },
        "credentials.apps": { en: "Products on the App Store", es: "Productos en el App Store" },
        "credentials.appcta": { en: "View on the App Store", es: "Ver en el App Store" },

        "contact.eyebrow": { en: "Next step", es: "Siguiente paso" },
        "contact.title": { en: "Let's discuss your next project.", es: "Hablemos de tu próximo proyecto." },
        "contact.text": { en: "Tell me what you need to assess, migrate or improve. In an initial conversation, we can review your goals and constraints and identify a practical next step.", es: "Cuéntame qué necesitas evaluar, migrar o mejorar. En una primera conversación revisamos tus objetivos y restricciones para definir el siguiente paso." },
        "contact.cta": { en: "Message me on LinkedIn", es: "Escríbeme por LinkedIn" },
        "contact.cta2": { en: "GitHub", es: "GitHub" },
        "footer.text": { en: "© {{year}} Rodrigo Quintanilla · Azure Solutions Architect Expert · Santiago, Chile", es: "© {{year}} Rodrigo Quintanilla · Azure Solutions Architect Expert · Santiago, Chile" },
        "services.quickwins": { en: "Deliverables", es: "Entregables" }
    },

    proof: [
        { value: "7", key: "proof.certs" },
        { value: "5+", key: "proof.years" },
        { value: "8", key: "proof.sectors" },
        { value: "3", key: "proof.apps" }
    ],

    // Chips sobre el H1 (3–4 máximo)
    focus: [
        { en: "Microsoft Fabric", es: "Microsoft Fabric" },
        { en: "Azure architecture", es: "Arquitectura Azure" },
        { en: "FinOps", es: "FinOps" },
        { en: "Platform assessments", es: "Diagnóstico de plataformas" }
    ],

    // Cinta de tecnologías bajo el hero (se repite en bucle)
    stack: ["Microsoft Azure", "Microsoft Fabric", "Power BI", "OneLake", "Azure Data Factory", "Synapse", "Terraform", "Bicep", "Azure DevOps", "GitHub Actions", "Microsoft Purview", "Entra ID", "FinOps", "Swift", "SwiftUI"],

    // Servicios: nombre · descripción · quick wins (lo que el cliente obtiene en las primeras semanas)
    services: [
        {
            num: "01",
            title: { en: "Fabric & Power BI assessment", es: "Diagnóstico de Fabric y Power BI" },
            description: { en: "Understand your platform's current state: capacity, workspaces, access, refresh failures and costs. A read-only review with findings prioritized by business impact.", es: "Conoce el estado de tu plataforma: capacidades, espacios de trabajo, accesos, fallas de actualización y costos. Una revisión sin cambios en tu entorno, priorizada por impacto de negocio." },
            quickwins: [
                { en: "Inventory of the platform components in scope", es: "Inventario de los componentes incluidos en el alcance" },
                { en: "Refresh failures and access risks to address", es: "Fallas de actualización y riesgos de acceso por resolver" },
                { en: "Prioritized action plan with supporting evidence", es: "Plan de acción priorizado y respaldado con evidencia" }
            ]
        },
        {
            num: "02",
            title: { en: "Migration to Microsoft Fabric", es: "Migración a Microsoft Fabric" },
            description: { en: "Plan and execute the move from Power BI Premium to Fabric capacities. Validate content, permissions and schedules before and after each migration stage.", es: "Planifica y ejecuta el paso de Power BI Premium a capacidades Fabric, con validación de contenido, permisos y programaciones antes y después de cada etapa." },
            quickwins: [
                { en: "Capacity allocation and migration sequence", es: "Distribución de capacidades y secuencia de migración" },
                { en: "Before-and-after validation of the agreed scope", es: "Validación del alcance acordado antes y después" },
                { en: "Completion report with results and outstanding items", es: "Informe de cierre con resultados y pendientes" }
            ]
        },
        {
            num: "03",
            title: { en: "Capacity sizing & FinOps", es: "Dimensionamiento de capacidad y FinOps" },
            description: { en: "Decide whether to retain, increase or optimize capacity using observed consumption, peak demand and operational constraints.", es: "Decide si conviene mantener, ampliar u optimizar la capacidad según el consumo observado, los picos de demanda y las necesidades de operación." },
            quickwins: [
                { en: "Capacity recommendation with assumptions and limits", es: "Recomendación de capacidad con supuestos y límites" },
                { en: "Highest-consuming workloads and optimization priorities", es: "Cargas de mayor consumo y prioridades de optimización" },
                { en: "Cost scenarios to support budget decisions", es: "Escenarios de costo para respaldar el presupuesto" }
            ]
        },
        {
            num: "04",
            title: { en: "Azure architecture & landing zones", es: "Arquitectura Azure y landing zones" },
            description: { en: "Design an Azure foundation for your workload: identity, networking, security and cost controls, guided by the Cloud Adoption and Well-Architected frameworks.", es: "Diseña una base Azure para tus cargas de trabajo: identidad, redes, seguridad y controles de costo, con los marcos Cloud Adoption y Well-Architected como referencia." },
            quickwins: [
                { en: "Architecture diagrams and documented decisions", es: "Diagramas y decisiones de arquitectura documentadas" },
                { en: "Proposed security and cost controls", es: "Propuesta de controles de seguridad y costos" },
                { en: "Infrastructure-as-code baseline for your team", es: "Base de infraestructura como código para tu equipo" }
            ]
        },
        {
            num: "05",
            title: { en: "Azure security & governance review", es: "Seguridad y gobierno en Azure" },
            description: { en: "Review identities, permissions, policies and resource exposure without changing your environment. Prioritize findings by risk and align recommendations with the Well-Architected security pillar.", es: "Revisa identidades, permisos, políticas y exposición de recursos sin modificar tu entorno. Los hallazgos se priorizan por riesgo, con recomendaciones alineadas al pilar de seguridad de Well-Architected." },
            quickwins: [
                { en: "Review of excessive permissions and credential risks", es: "Revisión de permisos excesivos y riesgos en credenciales" },
                { en: "Resource-level exposure and protection findings", es: "Hallazgos de exposición y protección por recurso" },
                { en: "Remediation plan prioritized by risk", es: "Plan de remediación priorizado por riesgo" }
            ]
        },
        {
            num: "06",
            title: { en: "Azure migration & subscription consolidation", es: "Migración y consolidación de suscripciones Azure" },
            description: { en: "Plan workload moves to Azure or across subscriptions and tenants. Identify dependencies, migration constraints and resources that need to be recreated.", es: "Planifica el traslado de cargas a Azure o entre suscripciones y directorios. Identifica dependencias, restricciones de migración y recursos que deben recrearse." },
            quickwins: [
                { en: "Migration feasibility matrix by resource", es: "Matriz de viabilidad de migración por recurso" },
                { en: "Effort, cost and risk estimates", es: "Estimación de esfuerzo, costos y riesgos" },
                { en: "Phased plan with validation and recovery steps", es: "Plan por etapas con validación y recuperación" }
            ]
        },
        {
            num: "07",
            title: { en: "Data platforms & governed reporting", es: "Plataformas de datos y gobierno de reportes" },
            description: { en: "Design lakehouse and medallion architectures in Fabric, with a curated Gold layer for Power BI and version-controlled deployment processes.", es: "Diseña arquitecturas lakehouse y medallón en Fabric, con una capa Gold de datos preparados para Power BI y procesos de despliegue con control de versiones." },
            quickwins: [
                { en: "Shared data architecture and ownership definitions", es: "Arquitectura de datos compartida y responsables definidos" },
                { en: "Data quality and reporting validation criteria", es: "Criterios de calidad de datos y validación de reportes" },
                { en: "Repeatable deployment workflow with CI/CD", es: "Flujo de despliegue reproducible con CI/CD" }
            ]
        },
        {
            num: "08",
            title: { en: "Architecture advisory & team mentoring", es: "Asesoría de arquitectura y mentoría" },
            description: { en: "Ongoing technical guidance without a full-time hire. Architecture reviews, standards and mentoring with a schedule tailored to your team's needs.", es: "Acompañamiento técnico continuo sin una contratación a tiempo completo. Revisiones de arquitectura, estándares y mentoría con una dedicación acordada según las necesidades de tu equipo." },
            quickwins: [
                { en: "Technical review of key architecture decisions", es: "Revisión técnica de decisiones clave de arquitectura" },
                { en: "Practical standards and operating guides", es: "Estándares prácticos y guías de operación" },
                { en: "Working sessions and knowledge transfer", es: "Sesiones de trabajo y transferencia de conocimiento" }
            ]
        }
    ],

    approach: [
        { num: "01", title: { en: "Scope & authorization", es: "Alcance y autorización" }, text: { en: "We document the objectives, deliverables and minimum access required before work begins.", es: "Definimos por escrito los objetivos, los entregables y los accesos mínimos necesarios antes de comenzar." } },
        { num: "02", title: { en: "Read-only assessment", es: "Evaluación de solo lectura" }, text: { en: "I collect information using the platform's administration tools, without changing the configuration of your environment.", es: "Recopilo información con las herramientas de administración de la plataforma, sin modificar la configuración de tu entorno." } },
        { num: "03", title: { en: "Analysis & priorities", es: "Análisis y prioridades" }, text: { en: "Findings are supported by verifiable data and prioritized by risk, business impact and effort to address them.", es: "Los hallazgos se respaldan con datos verificables y se priorizan por riesgo, impacto de negocio y esfuerzo de resolución." } },
        { num: "04", title: { en: "Recommendations & action plan", es: "Recomendaciones y plan de acción" }, text: { en: "You receive an executive summary, technical detail and a plan with clear next steps. Implementation is agreed and authorized separately.", es: "Recibes un resumen ejecutivo, el detalle técnico y un plan con próximos pasos claros. La implementación se acuerda y autoriza por separado." } }
    ],

    guarantees: [
        { en: "Read-only assessment; changes require your approval", es: "Evaluación de solo lectura; los cambios requieren tu aprobación" },
        { en: "Written scope, consent and minimal access for every engagement", es: "Alcance, consentimiento y acceso mínimo por escrito en cada servicio" },
        { en: "Recommendations backed by verifiable evidence", es: "Recomendaciones respaldadas con evidencia verificable" },
        { en: "One report for executives, one annex for engineers", es: "Un informe para dirección, un anexo para ingeniería" },
        { en: "Confidential handling of your organization's information", es: "Tratamiento confidencial de la información de tu organización" }
    ],

    sectors: [
        { en: "Banking", es: "Banca" }, { en: "Retail", es: "Retail" }, { en: "Insurance", es: "Seguros" },
        { en: "Construction & Engineering", es: "Construcción e ingeniería" }, { en: "Food & Consumer Goods", es: "Alimentos y consumo masivo" },
        { en: "Ports & Logistics", es: "Puertos y logística" }, { en: "Government", es: "Gobierno" }, { en: "Mining", es: "Minería" }
    ],

    // Las 3 primeras siempre visibles
    certifications: [
        { badge: "assets/img/certs/az-305.png", title: "Azure Solutions Architect Expert", code: "AZ-305", level: "Expert" },
        { badge: "assets/img/certs/microsoft-associate.svg", title: "Fabric Analytics Engineer Associate", code: "DP-600", level: "Associate" },
        { badge: "assets/img/certs/az-104.png", title: "Azure Administrator Associate", code: "AZ-104", level: "Associate" },
        { badge: "assets/img/certs/dp-900.png", title: "Azure Data Fundamentals", code: "DP-900", level: "Fundamentals" },
        { badge: "assets/img/certs/ai-900.png", title: "Azure AI Fundamentals", code: "AI-900", level: "Fundamentals" },
        { badge: "assets/img/certs/az-900.png", title: "Azure Fundamentals", code: "AZ-900", level: "Fundamentals" },
        { badge: "assets/img/certs/sc-900.png", title: "Security, Compliance and Identity Fundamentals", code: "SC-900", level: "Fundamentals" },
        { badge: "assets/img/certs/smpc.png", title: "Scrum Master Professional", code: "SMPC", level: "Professional" },
        { badge: "assets/img/certs/spopc.png", title: "Scrum Product Owner Professional", code: "SPOPC", level: "Professional" }
    ],

    apps: [
        { title: "Safeplace", tagline: { en: "Private vault for files, photos and videos — on-device encryption, zero servers.", es: "Bóveda privada para archivos, fotos y videos — cifrado en el dispositivo, sin servidores." }, platform: "iOS", icon: "assets/img/apps/safeplace.png", url: "https://apps.apple.com/us/app/safeplace-vault/id6761115917" },
        { title: "FlowImage", tagline: { en: "Convert and resize images on your Mac, iPhone or iPad.", es: "Convierte imágenes y ajusta su tamaño en tu Mac, iPhone o iPad." }, platform: "macOS · iOS · iPadOS", icon: "assets/img/apps/flowimage.png", url: "https://apps.apple.com/us/app/flowimagemac/id6761324168?mt=12" },
        { title: "Time2Split", tagline: { en: "Scan receipts, split group expenses and calculate who owes whom, all on your device.", es: "Escanea boletas, divide gastos en grupo y calcula quién debe a quién, todo en tu dispositivo." }, platform: "iOS", icon: "assets/img/apps/time2split.png", url: "https://apps.apple.com/us/app/time2split/id6761983454" }
    ],

    metadata: { version: "2.0.0", lastUpdated: "2026-09-02" }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioConfig;
}
