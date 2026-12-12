document.addEventListener('DOMContentLoaded', () => {
    /* ======================================================================
       1. NAVEGACIÓN ENTRE PANTALLAS Y BARRA DE PROGRESO (USABILIDAD)
       ====================================================================== */
    const navButtons = document.querySelectorAll('.nav-btn');
    const screens = document.querySelectorAll('.screen');
    const progressBarFill = document.getElementById('progressBarFill');
    const progressText = document.getElementById('progressText');
    const progressPercent = document.getElementById('progressPercent');

    const progressStates = {
        'screen-1': {
            percent: '33%',
            label: 'Progreso de exploración: Paso 1 de 3 (Jóvenes Practicantes)'
        },
        'screen-2': {
            percent: '66%',
            label: 'Progreso de exploración: Paso 2 de 3 (Personas Trabajadoras)'
        },
        'screen-3': {
            percent: '100%',
            label: 'Progreso de exploración: Paso 3 de 3 (Municipalidad / Admin)'
        }
    };

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            // Actualizar estado activo en botones
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Mostrar pantalla correspondiente
            screens.forEach(screen => {
                screen.classList.remove('active');
                if (screen.id === targetId) {
                    screen.classList.add('active');
                }
            });

            // Actualizar visibilidad del estado del sistema (Barra de progreso)
            if (progressStates[targetId]) {
                progressBarFill.style.width = progressStates[targetId].percent;
                progressPercent.textContent = progressStates[targetId].percent;
                progressText.textContent = progressStates[targetId].label;
            }
        });
    });

    /* ======================================================================
       2. ARQUITECTURA DE INFORMACIÓN: REVELACIÓN PROGRESIVA
       ====================================================================== */
    const revealButtons = document.querySelectorAll('.reveal-btn');
    revealButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-reveal');
            const content = document.getElementById(targetId);
            const isHidden = content.classList.contains('hidden');

            content.classList.toggle('hidden');
            btn.textContent = isHidden ? '🙈 Ocultar información' : '👁️ Ver materiales de consulta';
        });
    });

    /* ======================================================================
       3. ARQUITECTURA DE INFORMACIÓN: CLASIFICACIÓN MÚLTIPLE (PANTALLA 3)
       ====================================================================== */
    const btnSplitText = document.getElementById('btnSplitText');
    const classificationContainer = document.getElementById('classificationContainer');

    btnSplitText.addEventListener('click', () => {
        const isSingle = classificationContainer.classList.contains('single-view');
        if (isSingle) {
            classificationContainer.classList.remove('single-view');
            classificationContainer.classList.add('split-view');
            btnSplitText.textContent = '📄 Unificar Vista de Texto';
        } else {
            classificationContainer.classList.remove('split-view');
            classificationContainer.classList.add('single-view');
            btnSplitText.textContent = '📑 Dividir Texto por Categorías';
        }
    });

    /* ======================================================================
       4. DISEÑO INCLUSIVO E INTERACCIÓN: MENÚ HAMBURGUESA, FUENTE Y CONTRASTE
       ====================================================================== */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const sideDrawer = document.getElementById('sideDrawer');

    hamburgerBtn.addEventListener('click', () => {
        sideDrawer.classList.add('open');
        sideDrawer.setAttribute('aria-hidden', 'false');
    });

    closeDrawerBtn.addEventListener('click', () => {
        sideDrawer.classList.remove('open');
        sideDrawer.setAttribute('aria-hidden', 'true');
    });

    // Control de tamaño de fuente (A+, A-, Restablecer)
    let currentFontSize = 16;
    const htmlEl = document.documentElement;

    document.getElementById('fontIncrease').addEventListener('click', () => {
        if (currentFontSize < 22) {
            currentFontSize += 2;
            htmlEl.style.fontSize = `${currentFontSize}px`;
        }
    });

    document.getElementById('fontDecrease').addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            htmlEl.style.fontSize = `${currentFontSize}px`;
        }
    });

    document.getElementById('fontReset').addEventListener('click', () => {
        currentFontSize = 16;
        htmlEl.style.fontSize = '16px';
    });

    // Modo Alto Contraste
    const contrastToggle = document.getElementById('contrastToggle');
    contrastToggle.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    /* ======================================================================
       5. DISEÑO INCLUSIVO: SELECTOR DE IDIOMAS (ESPAÑOL, QUECHUA, ENGLISH)
       ====================================================================== */
    const translations = {
        es: {
            nav_seg1: 'Segmento 1: Jóvenes',
            nav_seg2: 'Segmento 2: Trabajadores',
            nav_seg3: 'Segmento 3: Municipalidad',
            acc_title: 'Accesibilidad e Inclusión',
            font_size_label: 'Tamaño de letra (Autonomía):',
            contrast_label: 'Visualización:',
            high_contrast: 'Modo Alto Contraste',
            lang_label: 'Seleccionar Idioma:',
            seg1_badge: 'Segmento 1: Jóvenes Practicantes (18+)',
            seg1_title: 'Explora Actividades Prácticas y Materiales',
            seg1_desc: 'Encuentros cortos de formación, intercambio de conocimientos y guías rápidas fuera de la educación formal.',
            seg1_form_title: 'Enviar Mensaje a Coordinación Juvenil',
            seg2_badge: 'Segmento 2: Personas Trabajadoras (20+)',
            seg2_title: 'Intercambio de Experiencias y Micro-Aprendizaje',
            seg2_desc: 'Contenido ligero y directo diseñado para actualizar tus habilidades sin saturar tu jornada laboral.',
            seg2_form_title: 'Enviar Formulario de Inscripción Rápida',
            seg3_badge: 'Segmento 3: Municipalidad / Administrador',
            seg3_title: 'Panel de Gestión y Clasificación de Solicitudes',
            seg3_desc: 'Administra encuentros comunitarios, organiza solicitudes de asistentes y audita materiales.',
            seg3_form_title: 'Enviar Consulta Administrativa'
        },
        qu: {
            nav_seg1: '1. T\'aqa: Wayna Sipaskuna',
            nav_seg2: '2. T\'aqa: Llamk\'aqkuna',
            nav_seg3: '3. T\'aqa: Munisipyu Kamachiq',
            acc_title: 'Allin Rikuywan Yanapay',
            font_size_label: 'Qillqap hatun kaynin:',
            contrast_label: 'Llimp\'i rikuy:',
            high_contrast: 'K\'anchaq Llimp\'i (Alto Contraste)',
            lang_label: 'Simita Akllay:',
            seg1_badge: '1. T\'aqa: Wayna Sipaskuna (18+ wata)',
            seg1_title: 'Musuq Yachaykunatawan Yanapakuykunata Maskhay',
            seg1_desc: 'Pisi pachallapi yachaykuna, yachay tinkuykuna hinallataq utqaylla qillqakuna.',
            seg1_form_title: 'Waynakuna Kamachiqman Willakuyta Apachiy',
            seg2_badge: '2. T\'aqa: Llamk\'aq Runakuna (20+ wata)',
            seg2_title: 'Yachay Tinkuy hinallataq Pisi Yachaykuna',
            seg2_desc: 'Llamk\'ayniykipi mana sayk\'unaykipaq ch\'uya yachaykuna.',
            seg2_form_title: 'Utqaylla Qillqakuyta Apachiy',
            seg3_badge: '3. T\'aqa: Munisipyu Kamachiq',
            seg3_title: 'Mañakuykunata Allichay hinallataq Kamachiy',
            seg3_desc: 'Llaqta yachay tinkuykunata, mañakuykunata ima allinta qhaway.',
            seg3_form_title: 'Kamachiq Tapukuyta Apachiy'
        },
        en: {
            nav_seg1: 'Segment 1: Youth',
            nav_seg2: 'Segment 2: Workers',
            nav_seg3: 'Segment 3: Municipality',
            acc_title: 'Accessibility & Inclusion',
            font_size_label: 'Font Size (Autonomy):',
            contrast_label: 'Display Mode:',
            high_contrast: 'High Contrast Mode',
            lang_label: 'Select Language:',
            seg1_badge: 'Segment 1: Young Interns (18+)',
            seg1_title: 'Explore Practical Activities & Reference Materials',
            seg1_desc: 'Short training sessions, knowledge exchanges, and quick guides outside formal programs.',
            seg1_form_title: 'Send Message to Youth Coordination',
            seg2_badge: 'Segment 2: Working Adults (20+)',
            seg2_title: 'Knowledge Exchange & Micro-Learning',
            seg2_desc: 'Light, direct content designed to upgrade your skills without overloading your workday.',
            seg2_form_title: 'Submit Quick Registration Form',
            seg3_badge: 'Segment 3: Municipality / Admin',
            seg3_title: 'Management & Request Classification Panel',
            seg3_desc: 'Manage community meetups, organize attendee requests, and audit learning materials.',
            seg3_form_title: 'Submit Administrative Inquiry'
        }
    };

    const languageSelector = document.getElementById('languageSelector');
    languageSelector.addEventListener('change', (e) => {
        const lang = e.target.value;
        const dict = translations[lang];
        if (!dict) return;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });
    });

    /* ======================================================================
       6. HUMAN-AI INTERACTION (BOTONES IA EN LAS 3 PANTALLAS)
       ====================================================================== */
    // Segmento 1: IA Generativa de temas nuevos
    const aiTopics = [
        '💡 Sugerencia IA #1: Taller práctico de "Diseño de Interfaces Inclusivas" — Cupos abiertos este viernes.',
        '💡 Sugerencia IA #2: Encuentro de intercambio "Cómo armar tu primer portafolio digital en 2 horas".',
        '💡 Sugerencia IA #3: Guía interactiva de "Automatización básica sin código para practicantes".'
    ];
    let aiTopicIndex = 0;

    document.getElementById('btnAiGen').addEventListener('click', () => {
        const outputBox = document.getElementById('aiGenOutput');
        const outputText = document.getElementById('aiGenText');
        outputBox.classList.remove('hidden');
        outputText.textContent = aiTopics[aiTopicIndex];
        aiTopicIndex = (aiTopicIndex + 1) % aiTopics.length;
    });

    // Segmento 2: Interfaz de Conversación (IA de Voz con Web Speech API)
    document.getElementById('btnAiVoice').addEventListener('click', () => {
        const statusBox = document.getElementById('aiVoiceStatus');
        const message = 'Hola. Bienvenido a AprendeRed para trabajadores. Esta semana tienes dos encuentros ligeros de cuarenta y cinco minutos: Gestión Ágil el jueves a las siete y media de la noche, y Herramientas Digitales el sábado por la tarde.';

        statusBox.innerHTML = `<p>🔊 <strong>Asistente IA hablando:</strong> "${message}"</p>`;

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(message);
            utterance.lang = 'es-ES';
            window.speechSynthesis.speak(utterance);
        }
    });

    // Segmento 3: IA de Información (Organizar lista de solicitudes)
    document.getElementById('btnAiInfo').addEventListener('click', () => {
        const aiInfoOutput = document.getElementById('aiInfoOutput');
        aiInfoOutput.classList.toggle('hidden');
    });

    /* ======================================================================
       7. PREVENCIÓN DE ERRORES EN FORMULARIOS DE LOS 3 SEGMENTOS
       ====================================================================== */
    function setupFormValidation(formId, fields, feedbackId, successMessage) {
        const form = document.getElementById(formId);
        const feedback = document.getElementById(feedbackId);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            fields.forEach(field => {
                const input = document.getElementById(field.id);
                const errorEl = document.getElementById(`err-${field.id}`);
                const value = input.value.trim();

                if (!value) {
                    errorEl.textContent = `⚠️ ${field.label} es obligatorio para evitar envíos incompletos.`;
                    isValid = false;
                } else if (field.type === 'email' && !value.includes('@')) {
                    errorEl.textContent = '⚠️ Ingresa un correo electrónico válido (ej. usuario@dominio.com).';
                    isValid = false;
                } else {
                    errorEl.textContent = '';
                }
            });

            if (isValid) {
                feedback.textContent = successMessage;
                feedback.classList.remove('hidden');
                form.reset();
                setTimeout(() => feedback.classList.add('hidden'), 5000);
            }
        });
    }

    // Validación Segmento 1: Enviar Mensaje
    setupFormValidation(
        'formSeg1',
        [
            { id: 's1Name', label: 'El nombre' },
            { id: 's1Topic', label: 'El tema de interés' },
            { id: 's1Msg', label: 'El mensaje' }
        ],
        'feedback-s1',
        '✅ ¡Mensaje enviado con éxito! Te responderemos pronto con actividades recomendadas.'
    );

    // Validación Segmento 2: Enviar Formulario
    setupFormValidation(
        'formSeg2',
        [
            { id: 's2Name', label: 'El nombre' },
            { id: 's2Schedule', label: 'El horario' },
            { id: 's2Email', label: 'El correo electrónico', type: 'email' }
        ],
        'feedback-s2',
        '✅ ¡Formulario registrado! Hemos reservado tu cupo en el horario seleccionado.'
    );

    // Validación Segmento 3: Enviar Consulta
    setupFormValidation(
        'formSeg3',
        [
            { id: 's3Admin', label: 'El responsable municipal' },
            { id: 's3Area', label: 'El área' },
            { id: 's3Query', label: 'El detalle de la consulta' }
        ],
        'feedback-s3',
        '✅ ¡Consulta administrativa procesada! El reporte ha sido generado en el sistema.'
    );
});