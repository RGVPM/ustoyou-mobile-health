/**
 * Bilingual homepage copy (EN / ES).
 *
 * All user-facing strings live here so the EN/ES toggle swaps real, selectable
 * text — never image text. Service keys mirror SERVICES[].slug in site.ts.
 *
 * Medical-claim discipline (YMYL): conservative, no guarantees, no fabricated
 * outcomes. Marcus De La Fuente is always "FNP-BC" / "board-certified nurse practitioner" —
 * never "doctor", "physician", or "MD/DO".
 */

export type Lang = "en" | "es";

type ServiceCopy = { name: string; blurb: string };
type Step = { title: string; body: string };
type Faq = { q: string; a: string };

export type Dict = {
  langName: string;
  otherLangName: string;
  skipToContent: string;

  nav: {
    services: string;
    telehealth: string;
    guides: string;
    serviceAreas: string;
    pricing: string;
    about: string;
    contact: string;
    book: string;
  };

  hero: {
    eyebrow: string;
    h1: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    note: string;
    photoNote: string;
    badges: string[];
  };

  stats: {
    eyebrow: string;
    items: { value: number; suffix?: string; label: string }[];
  };

  compare: {
    eyebrow: string;
    title: string;
    intro: string;
    usHeading: string;
    themHeading: string;
    rows: { us: string; them: string }[];
  };

  services: {
    eyebrow: string;
    title: string;
    intro: string;
    learnMore: string;
    items: Record<string, ServiceCopy>;
  };

  how: {
    eyebrow: string;
    title: string;
    steps: [Step, Step, Step];
  };

  why: {
    eyebrow: string;
    title: string;
    points: { title: string; body: string }[];
  };

  providers: {
    eyebrow: string;
    title: string;
    marcus: {
      name: string;
      credential: string;
      bio: string;
      photoAlt: string;
    };
    director: {
      label: string;
      name: string;
      bio: string;
    };
  };

  reviews: {
    eyebrow: string;
    title: string;
    intro: string;
    placeholder: string;
    attribution: string;
  };

  faq: {
    eyebrow: string;
    title: string;
    items: Faq[];
  };

  finalCta: {
    title: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };

  footer: {
    tagline: string;
    servicesHeading: string;
    areasHeading: string;
    contactHeading: string;
    legalHeading: string;
    privacy: string;
    terms: string;
    accessibility: string;
    disclaimerHeading: string;
    disclaimer: string;
    rights: string;
    guidesHeading: string;
    telehealthConsent: string;
    refund: string;
  };

  social: {
    followHeading: string;
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    thumbAlt: string;
  };
};

export const content: Record<Lang, Dict> = {
  en: {
    langName: "English",
    otherLangName: "Español",
    skipToContent: "Skip to main content",

    nav: {
      services: "Services",
      telehealth: "Telehealth",
      guides: "Guides",
      serviceAreas: "Service Areas",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      book: "Book Now",
    },

    hero: {
      eyebrow: "In-home medical care · San Antonio, TX",
      h1: "In-home medical care, brought to your door.",
      sub: "Us To You Mobile Health brings primary care and modern wellness treatments into your home — bilingual, unhurried, and led by a board-certified nurse practitioner. One practice for your whole household.",
      ctaPrimary: "Book a visit",
      ctaSecondary: "Explore services",
      note: "Care delivered by a board-certified nurse practitioner (FNP-BC), backed by a physician Medical Director.",
      photoNote:
        "Real photo coming soon — your nurse practitioner arriving for an in-home visit in San Antonio.",
      badges: [
        "Board-Certified FNP-BC",
        "Fully Bilingual",
        "Home Visits Only",
        "Physician-Backed",
      ],
    },

    stats: {
      eyebrow: "By the numbers",
      items: [
        { value: 7, label: "services, one practice" },
        { value: 2, label: "languages, spoken fluently" },
        { value: 20, suffix: "+", label: "zip codes served" },
        { value: 1, label: "nurse practitioner who knows your name" },
      ],
    },

    compare: {
      eyebrow: "One practice, not one product",
      title: "Your whole-household medical home — not a single-product subscription.",
      intro:
        "National GLP-1 platforms do one thing. Us To You is a full practice — weight loss included — with a local, board-certified provider you can actually reach, by telehealth or in your home.",
      usHeading: "Us To You Mobile Health",
      themHeading: "National GLP-1 platforms",
      rows: [
        {
          us: "Weight loss, primary care, IV therapy, B12, peptides, sclerotherapy & pediatrics",
          them: "GLP-1 weight loss only",
        },
        {
          us: "A San Antonio FNP-BC who knows your name",
          them: "A national platform, no local provider",
        },
        {
          us: "Telehealth and in-home visits",
          them: "Telehealth only, no in-person option",
        },
        {
          us: "Fully bilingual care in English & Spanish",
          them: "No bilingual clinical staff",
        },
        {
          us: "FNP-BC backed by a physician Medical Director",
          them: "Rotating online prescribers",
        },
      ],
    },

    services: {
      eyebrow: "What we do",
      title: "One practice, your whole household.",
      intro:
        "From everyday primary care to focused wellness therapies — all delivered at your kitchen table, on your schedule.",
      learnMore: "Learn more",
      items: {
        "primary-care": {
          name: "House Calls & Primary Care",
          blurb:
            "Annual exams, sick visits, chronic-condition management, and lab draws — your medical home, at home.",
        },
        "weight-loss": {
          name: "Medical Weight Loss",
          blurb:
            "Physician-overseen weight management with GLP-1 / GIP medications, paired with practical lifestyle coaching.",
        },
        "iv-therapy": {
          name: "IV Therapy",
          blurb:
            "Hydration and nutrient infusions for recovery, energy, and immune support, administered in your home.",
        },
        b12: {
          name: "B12 Injections",
          blurb:
            "Quick vitamin B12 injections to support energy and metabolism, available as a standalone visit or add-on.",
        },
        peptides: {
          name: "Peptide Therapy",
          blurb:
            "Evidence-informed peptide protocols for recovery and wellness, prescribed after a clinical evaluation.",
        },
        sclerotherapy: {
          name: "Sclerotherapy",
          blurb:
            "In-home treatment of spider and small varicose veins with a simple, minimally invasive injection.",
        },
        pediatrics: {
          name: "Pediatric House Calls",
          blurb:
            "Gentle, convenient care for children — well checks and sick visits without the waiting room.",
        },
      },
    },

    how: {
      eyebrow: "How it works",
      title: "Three steps to care at home.",
      steps: [
        {
          title: "Consult",
          body: "Tell us what you need by phone or online. We review your goals and history and confirm the right visit for you.",
        },
        {
          title: "Plan",
          body: "Your nurse practitioner builds a personalized plan and a transparent quote — reviewed with you before anything is scheduled.",
        },
        {
          title: "At-home visit",
          body: "We arrive at your door, on time, and provide unhurried care in the comfort and privacy of your own home.",
        },
      ],
    },

    why: {
      eyebrow: "Why Us To You",
      title: "Modern medicine, without the waiting room.",
      points: [
        {
          title: "Care that comes to you",
          body: "No traffic, no lobby, no rushed appointments — clinical care delivered at home, scheduled around your life.",
        },
        {
          title: "Fully bilingual",
          body: "Every consultation, plan, and follow-up is available in English or Spanish, so nothing gets lost in translation.",
        },
        {
          title: "Board-certified & physician-backed",
          body: "Visits are led by a board-certified nurse practitioner (FNP-BC) in collaboration with a physician Medical Director.",
        },
        {
          title: "Transparent pricing",
          body: "Clear, up-front costs reviewed before every visit. No surprise bills after care is delivered.",
        },
      ],
    },

    providers: {
      eyebrow: "Your care team",
      title: "Licensed clinicians, physician oversight.",
      marcus: {
        name: "Marcus De La Fuente",
        credential: "FNP-BC · Board-Certified Family Nurse Practitioner",
        bio: "Marcus De La Fuente is a board-certified Family Nurse Practitioner who founded Us To You Mobile Health to bring unhurried, relationship-based care into the home. He treats patients across the lifespan — from pediatrics to adult primary care and wellness — in English and Spanish. {{TODO: confirm years of experience, education, and NPI}}",
        photoAlt:
          "Portrait of Marcus De La Fuente, board-certified Family Nurse Practitioner",
      },
      director: {
        label: "Medical Director",
        name: "{{TODO: collaborating physician name, MD/DO}}",
        bio: "Our Medical Director is a licensed Texas physician who provides clinical collaboration and oversight, as required for nurse-practitioner practices in the state. {{TODO: confirm Medical Director name, specialty, and credentials}}",
      },
    },

    reviews: {
      eyebrow: "Patient experiences",
      title: "What our patients say.",
      intro:
        "We only publish reviews from real, verified patients. Their words are on the way.",
      placeholder:
        "{{TODO: insert a verified patient review — do not fabricate. Pull from Google Business Profile or written patient consent.}}",
      attribution: "{{TODO: patient first name + last initial}}",
    },

    faq: {
      eyebrow: "Good to know",
      title: "Frequently asked questions.",
      items: [
        {
          q: "What is in-home medical care?",
          a: "In-home medical care is professional medical treatment delivered at your home instead of a clinic. Us To You Mobile Health brings a board-certified nurse practitioner to your door for primary care, lab draws, weight management, IV therapy, and more — scheduled across San Antonio at a time that fits your day.",
        },
        {
          q: "Who provides the care?",
          a: "Care is provided by Marcus De La Fuente, a board-certified Family Nurse Practitioner (FNP-BC), in collaboration with a supervising physician who serves as Medical Director. This structure is standard for nurse-practitioner practices in Texas, so your visit is led by a licensed clinician and backed by physician oversight at every step.",
        },
        {
          q: "Which areas do you serve?",
          a: "We serve San Antonio and many surrounding communities, including Alamo Heights, Stone Oak, Boerne, Helotes, Schertz, and New Braunfels. Coverage depends on your address and the type of visit you need. Share your ZIP code when you reach out and we will confirm availability before you book.",
        },
        {
          q: "How does pricing and payment work?",
          a: "Fees depend on the service and visit type. We aim for transparent, up-front pricing with no surprise charges, and we review the full cost with you before any visit is scheduled. Contact us for a current quote, including whether HSA or FSA funds may be applied to your care.",
        },
        {
          q: "What can I expect during a visit?",
          a: "A home visit starts with a focused consultation about your goals and history, followed by an exam and any needed point-of-care testing. Your nurse practitioner then builds a personalized plan and, when appropriate, provides treatment on the spot — all unhurried and private, in the comfort of your own home.",
        },
        {
          q: "Are services available in Spanish?",
          a: "Yes. Us To You Mobile Health is a fully bilingual practice, and every consultation, treatment plan, and follow-up can be conducted in English or Spanish. Clear communication is part of safe care, so we make sure you understand your options and instructions in the language you are most comfortable using.",
        },
      ],
    },

    finalCta: {
      title: "Ready when you are.",
      body: "Book a bilingual in-home visit with a board-certified nurse practitioner — primary care or wellness, on your schedule.",
      ctaPrimary: "Book a visit",
      ctaSecondary: "Call us",
    },

    footer: {
      tagline:
        "Bilingual in-home medical care for San Antonio and surrounding communities.",
      servicesHeading: "Services",
      areasHeading: "Service Areas",
      contactHeading: "Contact",
      legalHeading: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      accessibility: "Accessibility",
      disclaimerHeading: "Medical disclaimer",
      disclaimer:
        "The information on this website is for general educational purposes only and is not medical advice, diagnosis, or treatment. It does not create a provider–patient relationship. Treatments are provided only after a clinical evaluation and may not be appropriate for everyone. Always consult a qualified health provider with questions about a medical condition. In an emergency, call 911.",
      rights: "All rights reserved.",
      guidesHeading: "Guides",
      telehealthConsent: "Telehealth Consent",
      refund: "Refunds & Cancellations",
    },

    social: {
      followHeading: "Follow us",
      eyebrow: "On Instagram",
      heading: "Follow @ustoyoumobilehealth",
      body: "In-home care tips, what to expect, and a look behind the scenes — from your San Antonio mobile health practice.",
      cta: "Follow on Instagram",
      thumbAlt: "Instagram post preview",
    },
  },

  es: {
    langName: "Español",
    otherLangName: "English",
    skipToContent: "Saltar al contenido principal",

    nav: {
      services: "Servicios",
      telehealth: "Telesalud",
      guides: "Guías",
      serviceAreas: "Áreas de Servicio",
      pricing: "Precios",
      about: "Nosotros",
      contact: "Contacto",
      book: "Reservar",
    },

    hero: {
      eyebrow: "Atención médica a domicilio · San Antonio, TX",
      h1: "Atención médica a domicilio, hasta tu puerta.",
      sub: "Us To You Mobile Health lleva la atención primaria y los tratamientos de bienestar modernos a tu hogar — bilingüe, sin prisas y dirigida por un enfermero practicante certificado. Una sola práctica para toda tu familia.",
      ctaPrimary: "Reservar una visita",
      ctaSecondary: "Ver servicios",
      note: "Atención brindada por un enfermero practicante certificado (FNP-BC), respaldado por un médico Director Médico.",
      photoNote:
        "Foto real próximamente — tu enfermero practicante llegando para una visita a domicilio en San Antonio.",
      badges: [
        "Certificado FNP-BC",
        "Totalmente Bilingüe",
        "Solo Visitas a Domicilio",
        "Respaldo Médico",
      ],
    },

    stats: {
      eyebrow: "En cifras",
      items: [
        { value: 7, label: "servicios, una sola práctica" },
        { value: 2, label: "idiomas, con fluidez" },
        { value: 20, suffix: "+", label: "códigos postales atendidos" },
        { value: 1, label: "enfermero practicante que sabe tu nombre" },
      ],
    },

    compare: {
      eyebrow: "Una práctica, no un solo producto",
      title: "Tu hogar médico para toda la familia — no una suscripción de un solo producto.",
      intro:
        "Las plataformas nacionales de GLP-1 hacen una sola cosa. Us To You es una práctica completa — incluida la pérdida de peso — con un proveedor local y certificado al que de verdad puedes contactar, por telesalud o en tu hogar.",
      usHeading: "Us To You Mobile Health",
      themHeading: "Plataformas nacionales de GLP-1",
      rows: [
        {
          us: "Pérdida de peso, atención primaria, terapia IV, B12, péptidos, escleroterapia y pediatría",
          them: "Solo pérdida de peso con GLP-1",
        },
        {
          us: "Un FNP-BC de San Antonio que sabe tu nombre",
          them: "Una plataforma nacional, sin proveedor local",
        },
        {
          us: "Telesalud y visitas a domicilio",
          them: "Solo telesalud, sin opción presencial",
        },
        {
          us: "Atención totalmente bilingüe en inglés y español",
          them: "Sin personal clínico bilingüe",
        },
        {
          us: "FNP-BC respaldado por un médico Director Médico",
          them: "Prescriptores en línea rotativos",
        },
      ],
    },

    services: {
      eyebrow: "Lo que hacemos",
      title: "Una práctica, para toda tu familia.",
      intro:
        "Desde la atención primaria diaria hasta terapias de bienestar específicas — todo en la mesa de tu cocina y según tu horario.",
      learnMore: "Más información",
      items: {
        "primary-care": {
          name: "Visitas a Domicilio y Atención Primaria",
          blurb:
            "Exámenes anuales, consultas por enfermedad, manejo de condiciones crónicas y toma de laboratorios — tu hogar médico, en casa.",
        },
        "weight-loss": {
          name: "Pérdida de Peso Médica",
          blurb:
            "Manejo de peso con supervisión médica usando medicamentos GLP-1 / GIP, junto con asesoría práctica de estilo de vida.",
        },
        "iv-therapy": {
          name: "Terapia Intravenosa",
          blurb:
            "Infusiones de hidratación y nutrientes para recuperación, energía y apoyo inmunológico, administradas en tu hogar.",
        },
        b12: {
          name: "Inyecciones de B12",
          blurb:
            "Inyecciones rápidas de vitamina B12 para apoyar la energía y el metabolismo, como visita individual o complemento.",
        },
        peptides: {
          name: "Terapia con Péptidos",
          blurb:
            "Protocolos de péptidos basados en evidencia para recuperación y bienestar, recetados tras una evaluación clínica.",
        },
        sclerotherapy: {
          name: "Escleroterapia",
          blurb:
            "Tratamiento a domicilio de arañas vasculares y várices pequeñas con una inyección sencilla y mínimamente invasiva.",
        },
        pediatrics: {
          name: "Visitas Pediátricas a Domicilio",
          blurb:
            "Atención suave y conveniente para niños — chequeos y consultas por enfermedad sin la sala de espera.",
        },
      },
    },

    how: {
      eyebrow: "Cómo funciona",
      title: "Tres pasos para recibir atención en casa.",
      steps: [
        {
          title: "Consulta",
          body: "Cuéntanos qué necesitas por teléfono o en línea. Revisamos tus objetivos e historial y confirmamos la visita adecuada para ti.",
        },
        {
          title: "Plan",
          body: "Tu enfermero practicante crea un plan personalizado y un presupuesto transparente — revisado contigo antes de agendar.",
        },
        {
          title: "Visita a domicilio",
          body: "Llegamos a tu puerta, puntuales, y brindamos atención sin prisas en la comodidad y privacidad de tu hogar.",
        },
      ],
    },

    why: {
      eyebrow: "Por qué Us To You",
      title: "Medicina moderna, sin sala de espera.",
      points: [
        {
          title: "Atención que llega a ti",
          body: "Sin tráfico, sin recepción, sin citas apuradas — atención clínica en casa, agendada según tu vida.",
        },
        {
          title: "Totalmente bilingüe",
          body: "Cada consulta, plan y seguimiento está disponible en inglés o español, para que nada se pierda en la traducción.",
        },
        {
          title: "Certificado y respaldado por un médico",
          body: "Las visitas son dirigidas por un enfermero practicante certificado (FNP-BC) en colaboración con un médico Director Médico.",
        },
        {
          title: "Precios transparentes",
          body: "Costos claros y por adelantado, revisados antes de cada visita. Sin facturas sorpresa después de la atención.",
        },
      ],
    },

    providers: {
      eyebrow: "Tu equipo de atención",
      title: "Profesionales con licencia, supervisión médica.",
      marcus: {
        name: "Marcus De La Fuente",
        credential: "FNP-BC · Enfermero Practicante Familiar Certificado",
        bio: "Marcus De La Fuente es un enfermero practicante familiar certificado que fundó Us To You Mobile Health para llevar al hogar una atención sin prisas y basada en la relación. Atiende a pacientes de todas las edades — desde pediatría hasta atención primaria y bienestar para adultos — en inglés y español. {{TODO: confirmar años de experiencia, formación y NPI}}",
        photoAlt:
          "Retrato de Marcus De La Fuente, enfermero practicante familiar certificado",
      },
      director: {
        label: "Director Médico",
        name: "{{TODO: nombre del médico colaborador, MD/DO}}",
        bio: "Nuestro Director Médico es un médico con licencia en Texas que brinda colaboración y supervisión clínica, según lo requerido para las prácticas de enfermeros practicantes en el estado. {{TODO: confirmar nombre, especialidad y credenciales del Director Médico}}",
      },
    },

    reviews: {
      eyebrow: "Experiencias de pacientes",
      title: "Lo que dicen nuestros pacientes.",
      intro:
        "Solo publicamos reseñas de pacientes reales y verificados. Sus palabras vienen en camino.",
      placeholder:
        "{{TODO: insertar una reseña verificada de un paciente — no inventar. Tomar del Perfil de Negocio de Google o con consentimiento escrito del paciente.}}",
      attribution: "{{TODO: nombre del paciente + inicial del apellido}}",
    },

    faq: {
      eyebrow: "Bueno saber",
      title: "Preguntas frecuentes.",
      items: [
        {
          q: "¿Qué es la atención médica a domicilio?",
          a: "La atención médica a domicilio es tratamiento médico profesional brindado en tu hogar en lugar de una clínica. Us To You Mobile Health lleva a tu puerta un enfermero practicante certificado para atención primaria, laboratorios, manejo de peso, terapia intravenosa y más — en San Antonio, a la hora que mejor te convenga.",
        },
        {
          q: "¿Quién brinda la atención?",
          a: "La atención la brinda Marcus De La Fuente, un enfermero practicante familiar certificado (FNP-BC), en colaboración con un médico supervisor que actúa como Director Médico. Esta estructura es estándar para las prácticas de enfermeros practicantes en Texas, así que tu visita es dirigida por un profesional con licencia y respaldada por supervisión médica.",
        },
        {
          q: "¿Qué áreas atienden?",
          a: "Atendemos San Antonio y muchas comunidades cercanas, incluyendo Alamo Heights, Stone Oak, Boerne, Helotes, Schertz y New Braunfels. La cobertura depende de tu dirección y del tipo de visita que necesites. Comparte tu código postal al contactarnos y confirmaremos la disponibilidad antes de reservar.",
        },
        {
          q: "¿Cómo funcionan los precios y el pago?",
          a: "Las tarifas dependen del servicio y del tipo de visita. Buscamos precios transparentes y por adelantado, sin cargos sorpresa, y revisamos el costo completo contigo antes de agendar cualquier visita. Contáctanos para una cotización actual, incluyendo si se pueden aplicar fondos de HSA o FSA a tu atención.",
        },
        {
          q: "¿Qué puedo esperar durante una visita?",
          a: "Una visita a domicilio comienza con una consulta enfocada sobre tus objetivos e historial, seguida de un examen y las pruebas necesarias en el lugar. Tu enfermero practicante crea un plan personalizado y, cuando es apropiado, brinda el tratamiento ahí mismo — sin prisas y en privado, en la comodidad de tu hogar.",
        },
        {
          q: "¿Los servicios están disponibles en español?",
          a: "Sí. Us To You Mobile Health es una práctica totalmente bilingüe, y cada consulta, plan de tratamiento y seguimiento puede realizarse en inglés o español. La comunicación clara es parte de una atención segura, por eso nos aseguramos de que entiendas tus opciones e instrucciones en el idioma con el que te sientas más cómodo.",
        },
      ],
    },

    finalCta: {
      title: "Listos cuando tú lo estés.",
      body: "Reserva una visita bilingüe a domicilio con un enfermero practicante certificado — atención primaria o bienestar, según tu horario.",
      ctaPrimary: "Reservar una visita",
      ctaSecondary: "Llámanos",
    },

    footer: {
      tagline:
        "Atención médica bilingüe a domicilio para San Antonio y comunidades cercanas.",
      servicesHeading: "Servicios",
      areasHeading: "Áreas de Servicio",
      contactHeading: "Contacto",
      legalHeading: "Legal",
      privacy: "Política de Privacidad",
      terms: "Términos del Servicio",
      accessibility: "Accesibilidad",
      disclaimerHeading: "Aviso médico",
      disclaimer:
        "La información de este sitio web es solo para fines educativos generales y no constituye consejo médico, diagnóstico ni tratamiento. No crea una relación entre proveedor y paciente. Los tratamientos se brindan solo después de una evaluación clínica y pueden no ser apropiados para todos. Consulta siempre a un proveedor de salud calificado ante cualquier duda sobre una condición médica. En una emergencia, llama al 911.",
      rights: "Todos los derechos reservados.",
      guidesHeading: "Guías",
      telehealthConsent: "Consentimiento de Telesalud",
      refund: "Reembolsos y Cancelaciones",
    },

    social: {
      followHeading: "Síguenos",
      eyebrow: "En Instagram",
      heading: "Síguenos en @ustoyoumobilehealth",
      body: "Consejos de atención a domicilio, qué esperar y un vistazo tras bambalinas — de tu práctica de salud móvil en San Antonio.",
      cta: "Seguir en Instagram",
      thumbAlt: "Vista previa de publicación de Instagram",
    },
  },
};
