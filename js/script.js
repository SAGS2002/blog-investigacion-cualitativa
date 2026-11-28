const tecnicasData = [
    {
        id: "entrevistas-semiestructuradas",
        numero: "Técnica 01",
        titulo: "Entrevistas Semiestructuradas",
        enfoque: "Guía Temática Flexible",
        concepto:
            "Es una técnica conversacional e interactiva basada en una guía de preguntas o áreas temáticas predeterminadas, pero con flexibilidad suficiente para que el entrevistador pueda profundizar, repreguntar o alterar el orden según fluya el diálogo.",
        caracteristicas: [
            "Parte de una guía de preguntas o áreas temáticas predeterminadas.",
            "Flexibilidad para profundizar, repreguntar o alterar el orden según el flujo del diálogo.",
            "Equilibra ejes temáticos definidos con apertura conversacional."
        ],
        aplicabilidad:
            "Se aplica cuando se requiere indagar sobre áreas temáticas previamente delimitadas manteniendo la libertad de repreguntar y profundizar según lo que surja en la conversación. En la normativa UPEL se integra en Investigación-Acción Participativa (IAP) y Estudios de Caso Cualitativos.",
        precursores: [
            {
                iniciales: "RM",
                nombre: "Robert K. Merton (1946)",
                periodo: "1946",
                resumen: "Introdujo las primeras bases del guion temático flexible (focused interview).",
                contexto:
                    "Sentó la transición entre la encuesta rígidamente estructurada y la conversación libre mediante una guía enfocada en temas relevantes.",
                obra: "Focused Interview / Entrevista focalizada (1946).",
                usoActual: "Guiones temáticos flexibles en entrevistas cualitativas y estudios de caso."
            },
            {
                iniciales: "TB",
                nombre: "Steven J. Taylor y Robert Bogdan (1984)",
                periodo: "1984",
                resumen: "Sistematizaron el diseño de guías flexibles orientadas a explorar la perspectiva del actor social.",
                contexto:
                    "Ordenaron pautas prácticas para conducir entrevistas cualitativas abiertas y flexibles respetando el sentido del informante.",
                obra: "Introducción a los métodos cualitativos de investigación (1984).",
                usoActual: "Diseño de guías cualitativas en ciencias sociales, educación y estudios de campo."
            }
        ]
    },
    {
        id: "entrevistas-profundidad",
        numero: "Técnica 02",
        titulo: "Entrevistas en Profundidad",
        enfoque: "Carácter Holístico, Íntimo y No Directivo",
        concepto:
            "Consiste en reiterados encuentros cara a cara entre el investigador y los informantes, dirigidos hacia la comprensión de las perspectivas, experiencias o situaciones que tienen los informantes respecto a sus vidas o procesos. Es de carácter holístico, íntimo y no directivo.",
        caracteristicas: [
            "Reiterados encuentros cara a cara entre el investigador y los informantes.",
            "Carácter holístico, íntimo y no directivo centrado en vidas o procesos.",
            "Orienta la comprensión de perspectivas, experiencias y significados internos."
        ],
        aplicabilidad:
            "Ideal para comprender en profundidad experiencias, trayectorias de vida, vivencias subjetivas y significados internos. Según el Manual UPEL (2016 / 2025), se privilegia en Estudios Etnográficos y Estudios Fenomenológicos.",
        precursores: [
            {
                iniciales: "HB",
                nombre: "Herbert Blumer (Interaccionismo Simbólico, 1937)",
                periodo: "1937",
                resumen: "Sustentó la necesidad epistemológica de acceder a los significados internos y subjetivos de los individuos.",
                contexto:
                    "Planteó que la conducta social se construye a partir de los significados que las personas otorgan a los objetos, situaciones y relaciones.",
                obra: "Interaccionismo Simbólico (1937).",
                usoActual: "Estudios fenomenológicos, biográficos y análisis de significados subjetivos."
            },
            {
                iniciales: "JS",
                nombre: "James P. Spradley (1979)",
                periodo: "1979",
                resumen: "Estableció la estructura etnográfica de la entrevista en profundidad.",
                contexto:
                    "Sistematizó cómo formular preguntas etnográficas para descubrir el sistema cultural y el lenguaje propio del informante.",
                obra: "The Ethnographic Interview (1979).",
                usoActual: "Investigación etnográfica y entrevistas cualitativas en campo."
            }
        ]
    },
    {
        id: "observacion-participante",
        numero: "Técnica 03",
        titulo: "Observación Participante",
        enfoque: "Inmersión Directa y Diario de Campo",
        concepto:
            "Técnica que involucra la inmersión directa del investigador en el entorno o comunidad estudiada. El investigador interactúa con los sujetos en su vida cotidiana a lo largo del tiempo, registrando de forma descriptiva los hechos y significados en un diario o cuaderno de campo.",
        caracteristicas: [
            "Inmersión directa del investigador en el entorno o comunidad estudiada.",
            "Interacción con los sujetos en su vida cotidiana a lo largo del tiempo.",
            "Registro descriptivo de hechos y significados en un diario o cuaderno de campo."
        ],
        aplicabilidad:
            "Se utiliza cuando se requiere convivir e interactuar en el contexto cotidiano para registrar prácticas y significados en su entorno natural. En el Manual UPEL es central en Estudios Etnográficos y en Investigación-Acción Participativa (IAP).",
        precursores: [
            {
                iniciales: "BM",
                nombre: "Bronislaw Malinowski (1922)",
                periodo: "1922",
                resumen: "Padre fundador de la observación participante y de la etnografía moderna.",
                contexto:
                    "Convivió directamente en el campo para documentar la vida cotidiana y la cultura local desde adentro.",
                obra: "Los argonautas del Pacífico Occidental (1922).",
                usoActual: "Etnografía, estudios comunitarios y trabajo de campo prolongado."
            },
            {
                iniciales: "EC",
                nombre: "Escuela de Sociología de Chicago (Década de 1920)",
                periodo: "Década de 1920",
                resumen: "Nels Anderson y Robert Park aplicaron la técnica al estudio de fenómenos comunitarios y urbanos.",
                contexto:
                    "Impulsaron la observación directa en barrios, dinámicas urbanas y grupos sociales en su entorno real.",
                obra: "Estudios urbanos y comunitarios de la Escuela de Chicago (década de 1920).",
                usoActual: "Investigación comunitaria, urbana, educativa y organizacional."
            }
        ]
    },
    {
        id: "observacion-no-participante",
        numero: "Técnica 04",
        titulo: "Observación No Participante",
        enfoque: "Registro Externo y Neutral",
        concepto:
            "Técnica en la cual el investigador recolecta datos presenciando el fenómeno, conducta o interacción de interés de manera externa y neutral, sin involucrarse ni alterar la dinámica natural de los sujetos observados.",
        caracteristicas: [
            "Recolección de datos presenciando el fenómeno, conducta o interacción de forma externa y neutral.",
            "El investigador no se involucra ni altera la dinámica natural de los sujetos.",
            "Favorece el registro sistemático sin interferir en el escenario observado."
        ],
        aplicabilidad:
            "Pertinente cuando se busca observar conductas, dinámicas o interacciones sin intervenir en ellas. Según el Manual UPEL, se emplea en Estudios de Caso Cualitativos en triangulación con entrevistas semiestructuradas y documentos.",
        precursores: [
            {
                iniciales: "AQ",
                nombre: "Adolphe Quetelet y pioneros de la sociología empírica (S. XIX)",
                periodo: "Siglo XIX",
                resumen: "Impulsaron el registro sistemático del comportamiento humano de forma externa.",
                contexto:
                    "Promovieron la observación metódica y el registro ordenado de fenómenos y conductas sociales.",
                obra: "Sociología empírica y observación sistemática (Siglo XIX).",
                usoActual: "Registro sistemático de conductas y dinámicas en contextos observables."
            },
            {
                iniciales: "EW",
                nombre: "Ebert Webb et al. (1966)",
                periodo: "1966",
                resumen: "Formalizaron las medidas no reactivas (Unobtrusive Measures), donde el observador no influye en la conducta de la población.",
                contexto:
                    "Sistematizaron estrategias de observación y recolección que evitan sesgar o alterar la conducta natural de los participantes.",
                obra: "Unobtrusive Measures (Ebert Webb et al., 1966).",
                usoActual: "Observación externa neutral y estudios de caso cualitativos."
            }
        ]
    },
    {
        id: "grupos-focales",
        numero: "Técnica 05",
        titulo: "Grupos Focales (Focus Groups)",
        enfoque: "Interacción y Sinergia Grupal",
        concepto:
            "Es una técnica de recolección cualitativa donde un moderador reúne a un grupo pequeño de personas (habitualmente entre 6 y 12) para debatir sobre un tema específico. Su valor distintivo no reside solo en las respuestas individuales, sino en la interacción y sinergia grupal.",
        caracteristicas: [
            "Moderador que reúne a un grupo pequeño (habitualmente entre 6 y 12 personas).",
            "Debate enfocado en un tema o estímulo específico.",
            "El valor distintivo reside en la interacción y sinergia grupal, no solo en respuestas individuales."
        ],
        aplicabilidad:
            "Adecuada para generar debate colectivo, contrastar puntos de vista y recoger la sinergia del grupo ante un tema o mensaje. En la normativa UPEL se integra en Investigación-Acción Participativa (IAP).",
        precursores: [
            {
                iniciales: "ML",
                nombre: "Robert K. Merton y Paul Lazarsfeld (1941–1946)",
                periodo: "1941–1946",
                resumen: "Merton acuñó e implementó la técnica en la Universidad de Columbia para evaluar las reacciones ante mensajes bélicos e institucionales.",
                contexto:
                    "Desarrollaron sesiones grupales focalizadas en la Universidad de Columbia para analizar cómo respondían los participantes a mensajes bélicos e institucionales.",
                obra: "Focused Interview / Estudios en la Universidad de Columbia (1941–1946).",
                usoActual: "Debates grupales (6 a 12 personas), evaluación de mensajes y procesos participativos (IAP)."
            }
        ]
    },
    {
        id: "testimonios-focalizados",
        numero: "Técnica 06",
        titulo: "Testimonios Focalizados",
        enfoque: "Relato Acotado a un Evento o Período",
        concepto:
            "Variación del método biográfico o de los relatos orales orientada exclusivamente a captar la narración de un sujeto sobre un evento, experiencia o período sociohistórico determinado (ej. una vivencia comunitaria o un hito institucional específico), sin abarcar la totalidad de su historia de vida.",
        caracteristicas: [
            "Variación del método biográfico o de los relatos orales.",
            "Centrada exclusivamente en la narración de un evento, experiencia o período sociohistórico determinado.",
            "No abarca la totalidad de la historia de vida, sino un hito o vivencia específica."
        ],
        aplicabilidad:
            "Muy útil para documentar vivencias comunitarias, hitos institucionales o experiencias en un período concreto. De acuerdo con el Manual UPEL (2016 / 2025), se privilegia en Estudios Fenomenológicos y relatos temáticos.",
        precursores: [
            {
                iniciales: "TZ",
                nombre: "William I. Thomas y Florian Znaniecki (1918–1920)",
                periodo: "1918–1920",
                resumen: "Introdujeron el uso riguroso de testimonios orales y documentos personales en El campesino polaco.",
                contexto:
                    "Analizaron cartas, relatos y documentos personales para comprender experiencias y procesos sociales concretos.",
                obra: "El campesino polaco en Europa y en América (1918–1920).",
                usoActual: "Testimonios orales, documentos personales y estudios fenomenológicos o biográficos."
            },
            {
                iniciales: "DB",
                nombre: "Daniel Bertaux (1981)",
                periodo: "1981",
                resumen: "Impulsó el enfoque del 'relato de vida focalizado' o temático para el estudio de colectividades y profesiones.",
                contexto:
                    "Propuso focalizar el relato biográfico en dimensiones o ámbitos específicos de la experiencia social y profesional.",
                obra: "Biography and Society / Relato de vida focalizado (1981).",
                usoActual: "Relatos focalizados sobre eventos, vivencias comunitarias o trayectorias acotadas."
            }
        ]
    }
];

// Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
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
}

// Pestañas y Visor de Técnicas
const tabsBar = document.getElementById("tabs-bar");
const viewer = document.getElementById("technique-viewer");
const authorModal = document.getElementById("author-modal");
const modalClose = document.getElementById("modal-close");

function initTabs() {
    if (!tabsBar || !viewer) return;

    tecnicasData.forEach((tech, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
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
    const caractHTML = tech.caracteristicas.map(item => `<li>${item}</li>`).join("");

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

    <p class="tech-concept"><strong>Concepto:</strong> ${tech.concepto}</p>

    <div class="tech-pillars">
      <div class="pillar">
        <h4>CARACTERÍSTICAS</h4>
        <ul>${caractHTML}</ul>
      </div>
      <div class="pillar accent">
        <h4>APLICABILIDAD Y CRITERIO UPEL</h4>
        <p>${tech.aplicabilidad}</p>
      </div>
    </div>

    <div class="precursors-header">
      <h4>PRECURSORES / REFERENTES CLAVE</h4>
      <span>Toca un referente para ver su aporte y obra</span>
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
            if (selectedTech && selectedTech.precursores[aIdx]) {
                openAuthorModal(selectedTech.precursores[aIdx], selectedTech.titulo);
            }
        });
    });
}

function openAuthorModal(author, techTitle) {
    if (!authorModal) return;
    document.getElementById("modal-avatar").textContent = author.iniciales;
    document.getElementById("modal-period").textContent = author.periodo;
    document.getElementById("modal-author-name").textContent = author.nombre;
    document.getElementById("modal-technique").textContent = `Técnica: ${techTitle}`;
    document.getElementById("modal-context").textContent = author.contexto;
    document.getElementById("modal-work").textContent = author.obra;
    document.getElementById("modal-usage").textContent = author.usoActual;

    authorModal.classList.add("open");
    authorModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeAuthorModal() {
    if (!authorModal) return;
    authorModal.classList.remove("open");
    authorModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (modalClose) {
    modalClose.addEventListener("click", closeAuthorModal);
}
if (authorModal) {
    authorModal.addEventListener("click", e => {
        if (e.target === authorModal) closeAuthorModal();
    });
}

// Filtro de fuentes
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

// Sección 05: Foro de Diálogo Crítico
const initialComments = [
    {
        author: "Síntesis Metodológica",
        topic: "Criterios Manual UPEL",
        text: "Según el Manual UPEL (2016 / 2025), estas seis técnicas se articulan dentro de la Investigación de Campo cualitativa o interpretativa según el diseño: etnografía, fenomenología, IAP o estudio de caso."
    },
    {
        author: "Nota sobre Relatos",
        topic: "6. Testimonios Focalizados",
        text: "El testimonio focalizado delimita el relato a un evento, vivencia comunitaria o hito institucional concreto, sin abarcar la totalidad de la historia de vida."
    }
];

const commentsFeed = document.getElementById("comments-feed");
const commentForm = document.getElementById("comment-form");

function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function renderComments(list) {
    if (!commentsFeed) return;
    commentsFeed.innerHTML = list
        .map(
            item => `
      <div class="comment-item">
        <div class="comment-top">
          <strong>${escapeHTML(item.author)}</strong>
          <span class="comment-badge">${escapeHTML(item.topic)}</span>
        </div>
        <p>${escapeHTML(item.text)}</p>
      </div>
    `
        )
        .join("");
}

function loadComments() {
    try {
        const raw = localStorage.getItem("blog_cualitativo_upel_comentarios");
        const parsed = raw ? JSON.parse(raw) : null;
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...initialComments];
    } catch (err) {
        return [...initialComments];
    }
}

const activeComments = loadComments();
renderComments(activeComments);

if (commentForm) {
    let feedbackEl = commentForm.querySelector(".comment-feedback");
    if (!feedbackEl) {
        feedbackEl = document.createElement("p");
        feedbackEl.className = "comment-feedback";
        feedbackEl.setAttribute("aria-live", "polite");
        commentForm.appendChild(feedbackEl);
    }

    commentForm.addEventListener("submit", e => {
        e.preventDefault();
        const authorInput = document.getElementById("comment-author");
        const topicSelect = document.getElementById("comment-topic");
        const textInput = document.getElementById("comment-text");

        const author = authorInput ? authorInput.value.trim() : "";
        const topic = topicSelect ? topicSelect.value : "Criterios Manual UPEL";
        const text = textInput ? textInput.value.trim() : "";

        if (!author || !text) {
            feedbackEl.textContent = "Completa tu nombre y tu comentario antes de publicar.";
            return;
        }

        activeComments.unshift({ author, topic, text });
        try {
            localStorage.setItem("blog_cualitativo_upel_comentarios", JSON.stringify(activeComments));
        } catch (err) {
            // Continúa mostrando el comentario aunque localStorage esté restringido
        }

        renderComments(activeComments);
        commentForm.reset();
        feedbackEl.textContent = "Comentario publicado correctamente.";

        setTimeout(() => {
            feedbackEl.textContent = "";
        }, 2500);
    });
}

initTabs();