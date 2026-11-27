const tecnicasData = [
    {
        id: "observacion",
        numero: "Técnica 01",
        titulo: "Observación Participante",
        enfoque: "Investigación Cualitativa",
        concepto:
            "Es una técnica de recolección de información que implica la inmersión del investigador en el entorno natural del grupo o comunidad estudiada. El investigador interactúa con los sujetos en sus actividades cotidianas a lo largo del tiempo, registrando detalladamente en cuadernos o diarios de campo tanto las acciones como las interpretaciones locales de la realidad.",
        rol: "Observador implicado en el entorno natural de los participantes.",
        aporte: "Accede a lo que las personas hacen en situaciones reales, más allá de lo que dicen hacer.",
        cuidado: "Distinguir entre el registro descriptivo de los hechos y el juicio interpretativo.",
        precursores: [
            {
                iniciales: "BM",
                nombre: "Bronislaw Malinowski",
                periodo: "1922 • Islas Trobriand",
                resumen: "Padre formal de la observación participante y de la etnografía moderna.",
                contexto:
                    "Convivió directamente durante períodos prolongados con los habitantes de las Islas Trobriand (Papúa Nueva Guinea), registrando su vida cotidiana desde el entorno real.",
                obra: "Los argonautas del Pacífico Occidental (1922), donde sistematizó la convivencia prolongada con la comunidad estudiada.",
                usoActual:
                    "Estudios etnográficos, investigación en comunidades, observación en entornos educativos y análisis de dinámicas cotidianas."
            },
            {
                iniciales: "EC",
                nombre: "Escuela de Sociología de Chicago",
                periodo: "Décadas de 1920 y 1930 • EE. UU.",
                resumen: "Nels Anderson y Robert Park impulsaron su uso en entornos urbanos.",
                contexto:
                    "Aplicaron la observación participante en contextos urbanos para estudiar fenómenos sociales, subculturas y problemáticas comunitarias.",
                obra: "Estudios urbanos de la Escuela de Chicago (como The Hobo de Nels Anderson, 1923).",
                usoActual:
                    "Investigación urbana, estudios comunitarios, análisis de espacios públicos y diagnóstico social."
            }
        ]
    },
    {
        id: "entrevista",
        numero: "Técnica 02",
        titulo: "Entrevista en Profundidad (Semiestructurada / Dialógica)",
        enfoque: "Investigación Cualitativa",
        concepto:
            "Es una técnica conversacional e interactiva mediante la cual un entrevistador busca comprender las perspectivas, vivencias, significados y construcciones teóricas que los informantes tienen sobre su vida o sobre un fenómeno específico. A diferencia del cuestionario cerrado, sigue un guion flexible donde se prioriza la palabra libre del sujeto.",
        rol: "Facilitador de la escucha y el diálogo.",
        aporte: "Profundiza en significados, motivaciones y experiencias individuales.",
        cuidado: "Evitar preguntas inducidas o respuestas socialmente esperadas.",
        precursores: [
            {
                iniciales: "BR",
                nombre: "Charles Booth y Seebohm Rowntree",
                periodo: "Siglo XIX y principios del XX • Reino Unido",
                resumen: "Pioneros en entrevistas abiertas y detalladas sobre condiciones de vida.",
                contexto:
                    "Realizaron entrevistas abiertas para indagar sobre las condiciones de vida de la clase trabajadora en ciudades británicas.",
                obra: "Life and Labour of the People in London (1889–1903).",
                usoActual:
                    "Estudios sociales, diagnósticos de condiciones de vida y evaluación de programas."
            },
            {
                iniciales: "HB",
                nombre: "Herbert Blumer (Interaccionismo Simbólico)",
                periodo: "Décadas de 1930–1960",
                resumen: "Estableció la importancia de estudiar los 'significados subjetivos'.",
                contexto:
                    "Destacó la necesidad de comprender cómo los individuos asignan significado a su mundo social mediante el diálogo cualitativo abierto.",
                obra: "Symbolic Interactionism: Perspective and Method (1969).",
                usoActual:
                    "Investigación cualitativa sobre percepciones, significados, experiencias y relaciones sociales."
            },
            {
                iniciales: "TB",
                nombre: "Steven J. Taylor y Robert Bogdan",
                periodo: "1984",
                resumen: "Sistematizaron las directrices de la entrevista en profundidad moderna.",
                contexto:
                    "Ordenaron criterios prácticos para realizar entrevistas abiertas y flexibles en ciencias sociales.",
                obra: "Introducción a los métodos cualitativos de investigación (1984).",
                usoActual:
                    "Trabajos de grado, investigación educativa, estudios sociales y levantamiento de testimonios."
            }
        ]
    },
    {
        id: "grupo-focal",
        numero: "Técnica 03",
        titulo: "Grupos Focales (Focus Groups)",
        enfoque: "Investigación Cualitativa",
        concepto:
            "Es una técnica de recolección cualitativa donde un moderador reúne a un grupo pequeño de personas (generalmente entre 6 y 10) para discutir y profundizar en torno a un tema o estímulo específico. La clave de la técnica radica en la interacción grupal, pues los datos no surgen solo de las respuestas individuales, sino del debate, consenso o disenso entre los participantes.",
        rol: "Moderador de la interacción grupal.",
        aporte: "Revela normas sociales, acuerdos y debates entre pares.",
        cuidado: "Evitar que una sola voz monopolice o condicione al grupo.",
        precursores: [
            {
                iniciales: "ML",
                nombre: "Robert K. Merton y Paul Lazarsfeld",
                periodo: "Década de 1940",
                resumen: "Merton es reconocido como el 'padre del grupo focal' (Focused Interview).",
                contexto:
                    "Desarrollaron la Focused Interview durante la Segunda Guerra Mundial para evaluar las reacciones de grupos ante la propaganda bélica y programas de radio.",
                obra: "The Focused Interview (Merton, Fiske y Kendall, 1956).",
                usoActual:
                    "Discusión grupal guiada (6 a 10 personas), validación de propuestas, análisis de percepciones compartidas y debate entre pares."
            }
        ]
    },
    {
        id: "historia-vida",
        numero: "Técnica 04",
        titulo: "Historia de Vida y Métodos Biográficos",
        enfoque: "Investigación Cualitativa",
        concepto:
            "Es una técnica cualitativa centrada en la recopilación sistemática de relatos orales y documentos personales (cartas, diarios, fotografías) de un individuo. Permite reconstruir no solo la trayectoria vital única de la persona, sino también los contextos sociohistóricos y culturales en los que transcurrió.",
        rol: "Compilador y analista de relatos y documentos personales.",
        aporte: "Reconstruye trayectorias vitales y contextos sociohistóricos y culturales.",
        cuidado: "Contrastar relatos personales con fuentes y contextos documentales.",
        precursores: [
            {
                iniciales: "TZ",
                nombre: "William I. Thomas y Florian Znaniecki",
                periodo: "1918–1920",
                resumen: "Pioneros en el análisis exhaustivo de cartas, autobiografías y relatos personales.",
                contexto:
                    "Estudiaron trayectorias migratorias y sociales analizando cartas, relatos y documentos personales.",
                obra: "El campesino polaco en Europa y en América (1918–1920).",
                usoActual:
                    "Estudios biográficos, trayectorias de vida, memoria histórica y documentos personales."
            },
            {
                iniciales: "CS",
                nombre: "Clifford Shaw",
                periodo: "1930",
                resumen: "Desarrolló la historia de vida aplicada a la criminología y sociología.",
                contexto:
                    "Presentó la perspectiva del sujeto desde sus propias palabras para comprender su experiencia vital y social.",
                obra: "The Jack-Roller (1930).",
                usoActual:
                    "Estudios narrativos, criminología social, trabajo social y relatos en primera persona."
            }
        ]
    },
    {
        id: "encuesta",
        numero: "Técnica 05",
        titulo: "Encuesta por Cuestionario (Survey)",
        enfoque: "Instrumento Estructurado / Apoyo en Investigación",
        concepto:
            "Es una técnica predominantemente cuantitativa orientada a obtener información estandarizada de una muestra representativa de personas mediante preguntas estructuradas (cerradas o de escala), con el propósito de cuantificar, comparar y generalizar distribuciones de datos en una población.",
        rol: "Diseñador del cuestionario y sistematizador de respuestas.",
        aporte: "Obtiene información estandarizada para comparar y describir distribuciones.",
        cuidado: "Redactar preguntas claras y evitar ambigüedades o sesgos de respuesta.",
        precursores: [
            {
                iniciales: "AQ",
                nombre: "Adolphe Quetelet",
                periodo: "Siglo XIX",
                resumen: "Uno de los padres de la estadística social y las primeras mediciones por encuestas.",
                contexto:
                    "Aplicó mediciones sistemáticas a poblaciones humanas para estudiar regularidades sociales.",
                obra: "Sur l'homme et le développement de ses facultés (1835).",
                usoActual:
                    "Mediciones estructuradas, registros poblacionales y diagnósticos con preguntas cerradas o de escala."
            },
            {
                iniciales: "LG",
                nombre: "Paul Lazarsfeld y George Gallup",
                periodo: "Décadas de 1930 y 1940",
                resumen: "Formalizaron el análisis en encuestas y el muestreo estadístico representativo.",
                contexto:
                    "Lazarsfeld formalizó técnicas de análisis en encuestas sociológicas y Gallup perfeccionó el muestreo representativo en opinión pública.",
                obra: "Estudios de opinión pública y análisis de encuestas sociales.",
                usoActual:
                    "Levantamiento de datos estandarizados, sondeos y complementos de diagnóstico."
            }
        ]
    },
    {
        id: "iap",
        numero: "Técnica 06",
        titulo: "Investigación-Acción Participativa (IAP) y Mapeos Sociales",
        enfoque: "Investigación Cualitativa Participativa",
        concepto:
            "Son técnicas comunitarias e interactivas de recolección de datos donde los participantes pasan de ser objetos estudiados a 'co-investigadores'. A través de asambleas, cartografías sociales y talleres colectivos, se diagnostican las problemáticas locales al mismo tiempo que se diseñan soluciones transformadoras.",
        rol: "Co-facilitador de procesos colectivos.",
        aporte: "Facilita diagnóstico conjunto, memoria y representación espacial.",
        cuidado: "Garantizar participación equitativa y registro fiel de acuerdos.",
        precursores: [
            {
                iniciales: "KL",
                nombre: "Kurt Lewin",
                periodo: "1946",
                resumen: "Acuñó el término Action Research (Investigación-Acción).",
                contexto:
                    "Planteó unir el conocimiento con la acción social para generar cambios concretos en los grupos.",
                obra: "Action Research and Minority Problems (1946).",
                usoActual:
                    "Procesos participativos, talleres colectivos y resolución práctica de problemáticas."
            },
            {
                iniciales: "PF",
                nombre: "Paulo Freire",
                periodo: "Décadas de 1960 y 1970",
                resumen: "Aportó la 'investigación temática' y la prioridad a la palabra y voz popular.",
                contexto:
                    "Impulsó procesos educativos y comunitarios partiendo de la realidad y la palabra de los participantes.",
                obra: "Pedagogía del oprimido (1970).",
                usoActual:
                    "Trabajo comunitario, asambleas, diálogos participativos y construcción colectiva."
            },
            {
                iniciales: "FB",
                nombre: "Orlando Fals Borda",
                periodo: "Décadas de 1970 y 1980",
                resumen: "Pionero en la consolidación metodológica de la IAP en Latinoamérica.",
                contexto:
                    "Consolidó la IAP junto a comunidades en Latinoamérica, integrando el saber local y la cartografía social.",
                obra: "Conocimiento y poder popular (1985).",
                usoActual:
                    "Mapeos sociales, talleres comunitarios y diagnóstico participativo en territorios."
            }
        ]
    }
];

// Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Referencias al DOM
const tabsBar = document.getElementById("tabs-bar");
const viewer = document.getElementById("technique-viewer");
const authorModal = document.getElementById("author-modal");
const modalClose = document.getElementById("modal-close");

function initTabs() {
    tecnicasData.forEach((tech, index) => {
        const btn = document.createElement("button");
        btn.className = `tab-btn ${index === 0 ? "active" : ""}`;
        btn.textContent = `${index + 1}. ${tech.titulo.split("(")[0].trim()}`;
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            renderTechnique(tech);
        });
        tabsBar.appendChild(btn);
    });

    renderTechnique(tecnicasData[0]);
}

function renderTechnique(tech) {
    const precursorsHTML = tech.precursores
        .map(
            (author, idx) => `
      <button type="button" class="author-card" data-tech-id="${tech.id}" data-author-idx="${idx}">
        <div class="author-monogram">${author.iniciales}</div>
        <div class="author-info">
          <span>${author.periodo}</span>
          <h5>${author.nombre}</h5>
          <p>${author.resumen}</p>
        </div>
      </button>
    `
        )
        .join("");

    viewer.innerHTML = `
    <div class="tech-top">
      <span class="tech-tag">${tech.numero} &bull; ${tech.enfoque}</span>
      <h3>${tech.titulo}</h3>
    </div>

    <p class="tech-concept">${tech.concepto}</p>

    <div class="tech-pillars">
      <div class="pillar">
        <h4>Rol del investigador</h4>
        <p>${tech.rol}</p>
      </div>
      <div class="pillar">
        <h4>Aporte distintivo</h4>
        <p>${tech.aporte}</p>
      </div>
      <div class="pillar">
        <h4>Cuidado metodológico</h4>
        <p>${tech.cuidado}</p>
      </div>
    </div>

    <div class="precursors-header">
      <h4>Precursores clave</h4>
      <span>Toca un autor para ver cómo lo aplicó, su obra y dónde se usa</span>
    </div>
    <div class="precursors-grid">
      ${precursorsHTML}
    </div>
  `;

    viewer.querySelectorAll(".author-card").forEach(card => {
        card.addEventListener("click", () => {
            const tId = card.getAttribute("data-tech-id");
            const aIdx = Number(card.getAttribute("data-author-idx"));
            const selectedTech = tecnicasData.find(t => t.id === tId);
            openAuthorModal(selectedTech.precursores[aIdx], selectedTech.titulo);
        });
    });
}

function openModal(modalEl) {
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal(modalEl) {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function openAuthorModal(author, techTitle) {
    document.getElementById("modal-avatar").textContent = author.iniciales;
    document.getElementById("modal-period").textContent = author.periodo;
    document.getElementById("modal-author-name").textContent = author.nombre;
    document.getElementById("modal-technique").textContent = `Técnica: ${techTitle}`;
    document.getElementById("modal-context").textContent = author.contexto;
    document.getElementById("modal-work").textContent = author.obra;
    document.getElementById("modal-usage").textContent = author.usoActual;

    openModal(authorModal);
}

modalClose.addEventListener("click", () => closeModal(authorModal));

authorModal.addEventListener("click", e => {
    if (e.target === authorModal) closeModal(authorModal);
});

// Filtro de recursos
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        document.querySelectorAll(".resource-card").forEach(card => {
            const cat = card.getAttribute("data-category");
            card.style.display = filter === "todos" || cat === filter ? "flex" : "none";
        });
    });
});

// Modal de asesoría
const consultModal = document.getElementById("consult-modal");
const btnOpenConsult = document.getElementById("btn-open-consult");
const consultClose = document.getElementById("consult-close");
const consultForm = document.getElementById("consult-form");
const consultFeedback = document.getElementById("consult-feedback");

btnOpenConsult.addEventListener("click", () => openModal(consultModal));
consultClose.addEventListener("click", () => closeModal(consultModal));

consultModal.addEventListener("click", e => {
    if (e.target === consultModal) closeModal(consultModal);
});

consultForm.addEventListener("submit", e => {
    e.preventDefault();
    consultFeedback.textContent = "¡Consulta enviada! Te responderemos pronto.";
    setTimeout(() => {
        consultForm.reset();
        consultFeedback.textContent = "";
        closeModal(consultModal);
    }, 2000);
});

initTabs();