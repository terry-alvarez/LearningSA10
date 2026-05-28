/**
 * JavaScript en 45 Minutos - Demo Educativa Interactiva
 * Para estudiantes de Arquitectura de Plataformas y Servicios de TI
 * Instituto Luis Felipe de las Casas Grieve
 */

// ============================================
// UTILIDADES GLOBALES
// ============================================

function showToast(message, type = 'info', title = '') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    const titles = { success: 'Exito', error: 'Error', warning: 'Atencion', info: 'Info' };

    toast.innerHTML = `
        <i class="fas ${icons[type]} toast-icon"></i>
        <div class="toast-content">
            <div class="toast-title">${title || titles[type]}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close"><i class="fas fa-times"></i></button>
        <div class="toast-progress"></div>
    `;

    container.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.style.animation = 'toastSlideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    });

    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'toastSlideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ============================================
// TIMER DE CLASE (45 MINUTOS)
// ============================================

let classSeconds = 0;
const TOTAL_SECONDS = 45 * 60;

function initClassTimer() {
    const timerDisplay = document.getElementById('timerDisplay');
    const progressBar = document.getElementById('classProgress');

    function update() {
        const remaining = TOTAL_SECONDS - classSeconds;
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        const percent = (classSeconds / TOTAL_SECONDS) * 100;
        progressBar.style.width = `${percent}%`;

        if (remaining <= 300 && remaining > 299) {
            showToast('Quedan 5 minutos de clase', 'warning', 'Tiempo');
        }
    }

    setInterval(() => {
        if (classSeconds < TOTAL_SECONDS) {
            classSeconds++;
            update();
        }
    }, 1000);

    update();
}

// ============================================
// CONTADOR DE ESTUDIANTES SIMULADO
// ============================================

function initStudentCounter() {
    const countEl = document.getElementById('studentCount');
    let count = 24;

    setInterval(() => {
        const change = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        count = Math.max(20, Math.min(30, count + change));
        if (countEl) countEl.textContent = count;
    }, 8000);
}

// ============================================
// NAVEGACION ENTRE MODULOS
// ============================================

let currentStep = 1;
const totalSteps = 6;
const checkpoints = new Set();

function initModuleNavigation() {
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const indicator = document.getElementById('moduleIndicator');
    const navLinks = document.querySelectorAll('.nav-link');
    const modules = document.querySelectorAll('.module');

    function updateUI() {
        btnPrev.disabled = currentStep === 1;
        btnNext.disabled = currentStep === totalSteps;
        indicator.textContent = `Modulo ${currentStep} de ${totalSteps}`;

        navLinks.forEach(link => {
            link.classList.toggle('active', parseInt(link.dataset.step) === currentStep);
        });

        modules.forEach(mod => {
            const step = parseInt(mod.dataset.step);
            mod.style.display = step === currentStep ? 'block' : 'none';
        });

        // Marcar checkpoint
        checkpoints.add(currentStep);
        updateProgress();

        // Scroll arriba
        document.getElementById('contentArea').scrollTop = 0;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    btnPrev.addEventListener('click', () => {
        if (currentStep > 1) { currentStep--; updateUI(); }
    });

    btnNext.addEventListener('click', () => {
        if (currentStep < totalSteps) { currentStep++; updateUI(); }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentStep = parseInt(link.dataset.step);
            updateUI();
        });
    });

    // Iniciar mostrando solo el primer modulo
    updateUI();
}

function updateProgress() {
    const percent = Math.round((checkpoints.size / totalSteps) * 100);
    const ring = document.getElementById('progressRing');
    const percentText = document.getElementById('progressPercent');

    if (ring) {
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (percent / 100) * circumference;
        ring.style.strokeDashoffset = offset;
    }
    if (percentText) percentText.textContent = `${percent}%`;

    // Actualizar checkpoints
    document.querySelectorAll('.checkpoint').forEach(cp => {
        const checkNum = parseInt(cp.dataset.check);
        const isDone = checkpoints.has(checkNum);
        cp.classList.toggle('done', isDone);
        cp.querySelector('i').className = isDone ? 'fas fa-check-circle' : 'far fa-circle';
    });
}

// ============================================
// MODULO 1: SALUDO INTERACTIVO
// ============================================

function initModule1() {
    const btn = document.getElementById('btnGreet');
    const input = document.getElementById('firstNameInput');
    const output = document.getElementById('greetOutput');

    if (!btn || !input || !output) return;

    btn.addEventListener('click', () => {
        const name = input.value.trim();
        if (!name) {
            output.innerHTML = '<span style="color:#f87171;"><i class="fas fa-exclamation-circle"></i> Escribe tu nombre primero</span>';
            return;
        }

        const hour = new Date().getHours();
        let greeting = 'Hola';
        if (hour < 12) greeting = 'Buenos dias';
        else if (hour < 18) greeting = 'Buenas tardes';
        else greeting = 'Buenas noches';

        output.innerHTML = `<span style="color:#4ade80;"><i class="fas fa-hand-sparkles"></i> ${greeting}, ${name}! Bienvenido a JavaScript.</span>`;

        showToast(`Hola ${name}! Este es tu primer codigo JS ejecutandose.`, 'success', 'Funciona!');
    });

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') btn.click();
    });
}

// ============================================
// MODULO 2: EDITOR DE VARIABLES
// ============================================

function initModule2() {
    const btnRun = document.getElementById('btnRunVar');
    const editor = document.getElementById('varEditor');
    const consoleEl = document.getElementById('varConsole');

    if (!btnRun || !editor || !consoleEl) return;

    btnRun.addEventListener('click', () => {
        consoleEl.innerHTML = '';
        const code = editor.value;
        const lines = code.split('\n');

        lines.forEach((line, i) => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('//')) return;

            const div = document.createElement('div');
            div.className = 'console-line';

            try {
                if (trimmed.startsWith('let ') || trimmed.startsWith('const ') || trimmed.startsWith('var ')) {
                    const varName = trimmed.split(' ')[1].split('=')[0].trim();
                    const varValue = trimmed.split('=').slice(1).join('=').trim().replace(/;$/, '');
                    div.innerHTML = `<span style="color:#60a5fa;">> Variable '${varName}' = ${varValue}</span>`;
                } else if (trimmed.includes('console.log')) {
                    const match = trimmed.match(/console\.log\((.*)\)/);
                    if (match) {
                        let content = match[1];
                        // Simular concatenacion simple
                        content = content.replace(/"/g, '').replace(/\+/g, '');
                        div.innerHTML = `<span style="color:#4ade80;">> ${content.trim()}</span>`;
                    }
                }
            } catch (e) {
                div.className += ' error';
                div.textContent = `> Error en linea ${i + 1}`;
            }

            if (div.textContent) consoleEl.appendChild(div);
        });

        if (!consoleEl.children.length) {
            consoleEl.innerHTML = '<span class="console-prompt">> Codigo ejecutado (sin salida visible)</span>';
        }

        showToast('Codigo ejecutado en el editor interactivo', 'info', 'Console');
    });

    // Explorador de tipos
    const typeCards = document.querySelectorAll('.type-card');
    const typeDetail = document.getElementById('typeDetail');

    const typeInfo = {
        string: {
            title: 'String (Texto)',
            desc: 'Cadenas de texto encerradas en comillas simples o dobles.',
            example: 'let nombre = "Ana";\nlet saludo = \'Hola\';\nconsole.log(nombre.length); // 3',
            use: 'Nombres, mensajes, URLs, cualquier texto.'
        },
        number: {
            title: 'Number (Numero)',
            desc: 'Valores numericos enteros o decimales.',
            example: 'let edad = 20;\nlet precio = 19.99;\nlet total = edad + 5; // 25',
            use: 'Edades, precios, contadores, calculos matematicos.'
        },
        boolean: {
            title: 'Boolean (Logico)',
            desc: 'Solo dos valores posibles: true o false.',
            example: 'let esMayor = true;\nlet tieneDeuda = false;\nif (esMayor) { ... }',
            use: 'Validaciones, estados, flags de control.'
        },
        array: {
            title: 'Array (Lista)',
            desc: 'Coleccion ordenada de valores.',
            example: 'let notas = [15, 18, 14, 20];\nnotas.push(16); // Agrega\nnotas[0]; // 15',
            use: 'Listas de datos, menus, resultados multiples.'
        },
        object: {
            title: 'Object (Objeto)',
            desc: 'Coleccion de pares clave-valor.',
            example: 'let alumno = {\n  nombre: "Ana",\n  edad: 20,\n  nota: 18\n};\nalumno.nombre; // "Ana"',
            use: 'Datos estructurados, configuraciones, registros.'
        }
    };

    typeCards.forEach(card => {
        card.addEventListener('click', () => {
            typeCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const info = typeInfo[card.dataset.type];
            if (info && typeDetail) {
                typeDetail.innerHTML = `
                    <h5 style="color:var(--azul-noche);margin-bottom:0.5rem;">${info.title}</h5>
                    <p style="margin-bottom:0.5rem;color:var(--gris-oscuro);">${info.desc}</p>
                    <pre style="background:var(--azul-noche);color:#a5b4fc;padding:0.75rem;border-radius:6px;font-size:0.8rem;overflow-x:auto;margin-bottom:0.5rem;"><code>${info.example}</code></pre>
                    <p style="font-size:0.85rem;color:var(--gris-texto);"><strong>Uso:</strong> ${info.use}</p>
                `;
            }
        });
    });
}

// ============================================
// MODULO 3: FUNCIONES VISUALES
// ============================================

function initModule3() {
    const btnRun = document.getElementById('btnRunFunc');
    const inputA = document.getElementById('funcInputA');
    const inputB = document.getElementById('funcInputB');
    const output = document.getElementById('funcOutput');

    if (!btnRun || !inputA || !inputB || !output) return;

    btnRun.addEventListener('click', () => {
        const a = parseFloat(inputA.textContent) || 0;
        const b = parseFloat(inputB.textContent) || 0;
        const result = a + b;

        output.textContent = result;
        output.classList.remove('pulse');
        void output.offsetWidth;
        output.classList.add('pulse');

        showToast(`Funcion ejecutada: ${a} + ${b} = ${result}`, 'success', 'Funcion');
    });

    // Retos
    const challengeBtns = document.querySelectorAll('.btn-challenge');
    const answerBox = document.getElementById('challengeAnswer');

    const answers = {
        1: `function duplicar(x) {\n  return x * 2;\n}\n\n// Uso:\nduplicar(5); // 10`,
        2: `function esMayor(edad) {\n  return edad >= 18;\n}\n\n// Uso:\nesMayor(20); // true\nesMayor(15); // false`,
        3: `function saludar(nombre) {\n  return "Hola, " + nombre + "!";\n}\n\n// Uso:\nsaludar("Ana"); // "Hola, Ana!"`
    };

    challengeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const num = btn.dataset.answer;
            const item = btn.closest('.challenge-item');

            item.classList.add('completed');
            item.querySelector('.challenge-status i').className = 'fas fa-check-circle';

            if (answerBox) {
                answerBox.textContent = answers[num];
                answerBox.classList.add('show');
            }

            showToast(`Reto ${num} completado! Revisa la solucion.`, 'success', 'Reto');
        });
    });
}

// ============================================
// MODULO 4: LABORATORIO DE EVENTOS
// ============================================

function initModule4() {
    const eventBox = document.getElementById('eventBox');
    const eventInput = document.getElementById('eventInput');
    const eventRange = document.getElementById('eventRange');
    const rangeValue = document.getElementById('rangeValue');
    const monitor = document.getElementById('eventMonitor');
    const btnClear = document.getElementById('btnClearEvents');

    if (!eventBox || !monitor) return;

    function logEvent(name, desc) {
        const now = new Date();
        const time = now.toLocaleTimeString('es-ES', { hour12: false });

        const line = document.createElement('div');
        line.className = 'monitor-line';
        line.innerHTML = `
            <span class="timestamp">${time}</span>
            <span class="event-name">${name}</span>
            <span class="event-desc">${desc}</span>
        `;

        monitor.appendChild(line);
        monitor.scrollTop = monitor.scrollHeight;

        // Limitar lineas
        while (monitor.children.length > 20) {
            monitor.removeChild(monitor.firstChild);
        }
    }

    eventBox.addEventListener('click', () => {
        logEvent('click', 'Clic en el boton azul');
    });

    eventBox.addEventListener('dblclick', () => {
        logEvent('dblclick', 'Doble clic detectado');
    });

    eventBox.addEventListener('mouseover', () => {
        logEvent('mouseover', 'Mouse entro al elemento');
    });

    eventBox.addEventListener('mouseout', () => {
        logEvent('mouseout', 'Mouse salio del elemento');
    });

    if (eventInput) {
        eventInput.addEventListener('keydown', (e) => {
            logEvent('keydown', `Tecla presionada: "${e.key}"`);
        });

        eventInput.addEventListener('keyup', (e) => {
            logEvent('keyup', `Tecla liberada: "${e.key}"`);
        });

        eventInput.addEventListener('input', () => {
            logEvent('input', `Valor cambiado: "${eventInput.value}"`);
        });
    }

    if (eventRange && rangeValue) {
        eventRange.addEventListener('input', () => {
            rangeValue.textContent = eventRange.value;
            logEvent('input', `Slider movido a: ${eventRange.value}`);
        });
    }

    btnClear?.addEventListener('click', () => {
        monitor.innerHTML = `
            <div class="monitor-line system">
                <span class="timestamp">--:--:--</span>
                <span class="event-name">Sistema</span>
                <span class="event-desc">Monitor limpiado. Interactua de nuevo.</span>
            </div>
        `;
        showToast('Monitor de eventos limpiado', 'info');
    });
}

// ============================================
// MODULO 5: MANIPULACION DEL DOM
// ============================================

function initModule5() {
    const preview = document.getElementById('domPreview');
    const newItemInput = document.getElementById('newItemText');
    const btnAdd = document.getElementById('btnAddItem');
    const btnFontUp = document.getElementById('btnFontUp');
    const btnFontDown = document.getElementById('btnFontDown');
    const btnShuffle = document.getElementById('btnShuffle');
    const btnSort = document.getElementById('btnSort');
    const btnClearAll = document.getElementById('btnClearAll');
    const countEl = document.getElementById('elementCount');
    const codeReveal = document.getElementById('domCodeReveal');

    if (!preview) return;

    let itemCounter = 3;
    let currentFontSize = 14;

    function updateCount() {
        const count = preview.querySelectorAll('.dom-item').length;
        if (countEl) countEl.textContent = `${count} elemento${count !== 1 ? 's' : ''}`;
    }

    function createItem(text) {
        itemCounter++;
        const div = document.createElement('div');
        div.className = 'dom-item';
        div.dataset.id = itemCounter;
        div.innerHTML = `
            <span class="item-text">${text}</span>
            <div class="item-actions">
                <button class="btn-item-edit" title="Editar"><i class="fas fa-pen"></i></button>
                <button class="btn-item-delete" title="Eliminar"><i class="fas fa-trash"></i></button>
            </div>
        `;

        div.querySelector('.btn-item-delete').addEventListener('click', () => {
            div.style.animation = 'fadeIn 0.2s ease reverse forwards';
            setTimeout(() => { div.remove(); updateCount(); }, 200);
        });

        div.querySelector('.btn-item-edit').addEventListener('click', () => {
            const span = div.querySelector('.item-text');
            const newText = prompt('Editar texto:', span.textContent);
            if (newText !== null && newText.trim()) {
                span.textContent = newText.trim();
            }
        });

        return div;
    }

    btnAdd?.addEventListener('click', () => {
        const text = newItemInput?.value.trim();
        if (!text) {
            showToast('Escribe algo para agregar', 'warning');
            return;
        }
        preview.appendChild(createItem(text));
        if (newItemInput) newItemInput.value = '';
        updateCount();
        showToast('Elemento agregado al DOM', 'success', 'DOM');

        if (codeReveal) {
            codeReveal.querySelector('code').textContent = `// Crear elemento\nconst nuevo = document.createElement('div');\nnuevo.className = 'dom-item';\nnuevo.innerHTML = '<span>${text}</span>';\n\n// Agregar al DOM\npreview.appendChild(nuevo);`;
        }
    });

    newItemInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') btnAdd?.click();
    });

    // Inicializar botones existentes
    preview.querySelectorAll('.dom-item').forEach(item => {
        item.querySelector('.btn-item-delete')?.addEventListener('click', () => {
            item.remove();
            updateCount();
        });
    });

    // Cambiar color de fondo
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            preview.style.backgroundColor = color + '15';
            preview.style.borderColor = color + '40';
            showToast(`Color de fondo cambiado`, 'info');
        });
    });

    // Tamaño de fuente
    btnFontUp?.addEventListener('click', () => {
        currentFontSize = Math.min(24, currentFontSize + 2);
        preview.style.fontSize = currentFontSize + 'px';
    });

    btnFontDown?.addEventListener('click', () => {
        currentFontSize = Math.max(10, currentFontSize - 2);
        preview.style.fontSize = currentFontSize + 'px';
    });

    // Mezclar
    btnShuffle?.addEventListener('click', () => {
        const items = Array.from(preview.querySelectorAll('.dom-item'));
        items.sort(() => Math.random() - 0.5);
        items.forEach(item => preview.appendChild(item));
        showToast('Elementos mezclados aleatoriamente', 'info');
    });

    // Ordenar
    btnSort?.addEventListener('click', () => {
        const items = Array.from(preview.querySelectorAll('.dom-item'));
        items.sort((a, b) => {
            const textA = a.querySelector('.item-text').textContent.toLowerCase();
            const textB = b.querySelector('.item-text').textContent.toLowerCase();
            return textA.localeCompare(textB);
        });
        items.forEach(item => preview.appendChild(item));
        showToast('Elementos ordenados alfabeticamente', 'success');
    });

    // Limpiar todo
    btnClearAll?.addEventListener('click', () => {
        preview.innerHTML = `
            <div class="dom-item" data-id="1">
                <span class="item-text">Elemento 1</span>
                <div class="item-actions">
                    <button class="btn-item-edit" title="Editar"><i class="fas fa-pen"></i></button>
                    <button class="btn-item-delete" title="Eliminar"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        itemCounter = 1;
        updateCount();
        showToast('DOM reiniciado', 'warning');
    });
}

// ============================================
// MODULO 6: APP DE TAREAS (PROYECTO FINAL)
// ============================================

function initModule6() {
    const input = document.getElementById('todoInput');
    const prioritySelect = document.getElementById('todoPriority');
    const btnAdd = document.getElementById('btnAddTodo');
    const list = document.getElementById('todoList');
    const totalEl = document.getElementById('totalTasks');
    const doneEl = document.getElementById('doneTasks');
    const pendingEl = document.getElementById('pendingTasks');
    const progressFill = document.getElementById('todoProgressFill');
    const progressText = document.getElementById('todoProgressText');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (!input || !btnAdd || !list) return;

    let tasks = [];
    let taskIdCounter = 0;
    let currentFilter = 'all';

    function updateStats() {
        const total = tasks.length;
        const done = tasks.filter(t => t.completed).length;
        const pending = total - done;
        const percent = total > 0 ? Math.round((done / total) * 100) : 0;

        if (totalEl) totalEl.textContent = total;
        if (doneEl) doneEl.textContent = done;
        if (pendingEl) pendingEl.textContent = pending;
        if (progressFill) progressFill.style.width = `${percent}%`;
        if (progressText) progressText.textContent = `${percent}% completado`;
    }

    function createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;
        li.innerHTML = `
            <button class="todo-check ${task.completed ? 'checked' : ''}">
                ${task.completed ? '<i class="fas fa-check"></i>' : ''}
            </button>
            <span class="todo-text">${escapeHtml(task.text)}</span>
            <span class="todo-priority ${task.priority}">${task.priority}</span>
            <button class="todo-delete"><i class="fas fa-times"></i></button>
        `;

        li.querySelector('.todo-check').addEventListener('click', () => {
            task.completed = !task.completed;
            renderTasks();
            updateStats();
        });

        li.querySelector('.todo-delete').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTasks();
            updateStats();
            showToast('Tarea eliminada', 'info');
        });

        return li;
    }

    function renderTasks() {
        list.innerHTML = '';

        let filtered = tasks;
        if (currentFilter === 'pending') filtered = tasks.filter(t => !t.completed);
        if (currentFilter === 'done') filtered = tasks.filter(t => t.completed);

        if (filtered.length === 0) {
            list.innerHTML = `
                <li class="todo-empty">
                    <i class="fas fa-clipboard-list"></i>
                    <p>${currentFilter === 'all' ? 'No hay tareas aun. Agrega tu primera tarea arriba!' : 'No hay tareas en esta categoria.'}</p>
                </li>
            `;
            return;
        }

        filtered.forEach(task => {
            list.appendChild(createTaskElement(task));
        });
    }

    function addTask() {
        const text = input.value.trim();
        if (!text) {
            showToast('Escribe una tarea primero', 'warning');
            return;
        }

        taskIdCounter++;
        tasks.push({
            id: taskIdCounter,
            text: text,
            priority: prioritySelect?.value || 'normal',
            completed: false
        });

        input.value = '';
        renderTasks();
        updateStats();
        showToast('Tarea agregada!', 'success');
    }

    btnAdd.addEventListener('click', addTask);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    updateStats();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// SIDEBAR: FAQ ACORDEON
// ============================================

function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.closest('.faq-item');
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });
}

// ============================================
// MODALES DE RECURSOS
// ============================================

function initResourceModals() {
    document.getElementById('resCheatSheet')?.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('cheatModal');
    });

    document.getElementById('resExercises')?.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('exerciseModal');
    });

    document.getElementById('closeCheat')?.addEventListener('click', () => closeModal('cheatModal'));
    document.getElementById('closeExercise')?.addEventListener('click', () => closeModal('exerciseModal'));

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal.id);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(m => closeModal(m.id));
        }
    });
}

// ============================================
// INICIALIZACION GENERAL
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initClassTimer();
    initStudentCounter();
    initModuleNavigation();
    initModule1();
    initModule2();
    initModule3();
    initModule4();
    initModule5();
    initModule6();
    initFAQ();
    initResourceModals();

    // Toast de bienvenida
    setTimeout(() => {
        showToast('Clase iniciada! Tienes 45 minutos. Usa los botones para navegar entre modulos.', 'info', 'Bienvenido');
    }, 1000);
});
