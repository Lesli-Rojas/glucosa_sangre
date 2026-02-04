const infoDisplay = document.getElementById('infoDisplay');
const botones = document.querySelectorAll('.menu-btn');
const menuPrincipal = document.querySelector('.menu-principal');
const submenu = document.querySelector('.submenu');

const inicioLink = document.getElementById('inicioLink');
const conocenosLink = document.getElementById('conocenosLink');
const bienvenida = document.getElementById('bienvenida');
const conocenos = document.getElementById('conocenos');

const info = {
    frases: `
        <h3>Eslogan</h3
        <p>
            “Vivir, entender y avanzar… por un día más.”
        </p>
        <img src="asset/eslogan.png" alt="Imagen eslogan" class="section-img">
        `,
    introduccion: `
        <h3>Introducción</h3>
        <p>
            La diabetes es una enfermedad crónica que transforma la vida de quien la padece. No solo implica cambios físicos, sino también emocionales y sociales. Vivir con diabetes significa aprender a tomar decisiones constantes sobre la alimentación, la actividad y la salud. Muchas personas desean mantener la normalidad de su vida, pero con el tiempo descubren que adaptarse es parte del proceso. Comprender lo que ocurre dentro del cuerpo se vuelve clave para seguir adelante.
            
        </p>
        <img src="asset/introduccion.png" alt="Imagen introduccion" class="section-img">
    `,
    origen: `
        <h3>Origen del Proyecto</h3>
        <p>
            "Por un día más" nace de la necesidad de entender la diabetes desde una perspectiva real y humana. No se trata de volver al pasado, sino de construir una nueva forma de vivir con la enfermedad. Cada día representa una oportunidad para aprender, prevenir riesgos y mejorar la calidad de vida. El proyecto surge como un acompañamiento en ese proceso diario.
        </p>
        <img src="asset/origen.png" alt="Imagen origen" class="section-img">
    `,
    descripcion: `
        <h3>Descripción del Proyecto</h3>
        <p>
            Por un día más es un proyecto de simulación del comportamiento de la glucosa en sangre durante un periodo de 24 horas. Considera factores como la insulina, la alimentación, el ejercicio y el ayuno. Utiliza un modelo matemático basado en una ecuación diferencial resuelta con el método de Runge-Kutta. Su objetivo es representar de forma simplificada la realidad diaria de una persona con diabetes.
        </p>
        <img src="asset/mision.png" alt="Imagen misión" class="section-img">
    `,
    chatbot: `
        <h3>Integración de un Chatbot de Acompañamiento</h3>
        <p>
           El proyecto integra un chatbot como apoyo al paciente y al médico.
            El chatbot no sustituye el criterio médico, sino que cumple funciones de apoyo, tales como:

            ° Ayuda a interpretar los resultados de la simulación.
            ° Explica estados como hipoglucemia e hiperglucemia.
            ° Acompaña el seguimiento diario de la glucosa.
            ° Humaniza los datos y facilita decisiones informadas.
        </p>
        <img src="asset/chatbot.png" alt="Imagen chatbot" class="section-img">
    `,
    
    mision: `
        <h3>Misión</h3>
        <p>
            Desarrollar una herramienta de simulación y análisis del comportamiento de la glucosa en sangre que combine modelos matemáticos, visualización de datos y acompañamiento digital. El propósito es apoyar el control, la prevención y la toma de decisiones informadas en personas con diabetes y profesionales de la salud.
        <p>   
        <img src="asset/mision.png" alt="Imagen misión" class="section-img">
    `,
    vision: `
        <h3>Visión</h3>
        <p>
            Convertirse en una plataforma innovadora dentro del ámbito de la salud digital, integrando simulación computacional e inteligencia artificial. Busca contribuir al manejo personalizado de la diabetes y al desarrollo de tecnologías médicas accesibles, confiables y centradas en el paciente.
        </p>
        <img src="asset/vision.png" alt="Imagen visión" class="section-img">
    `,
    objetivo: `
        <h3>Objetivo</h3>
        <p>
            Desarrollar una herramienta de simulación computacional que permita analizar el comportamiento de la glucosa en sangre a lo largo del tiempo. Su finalidad es apoyar a personas con diabetes y profesionales de la salud en la toma de decisiones, promoviendo el autocontrol, la prevención de riesgos y una mejor calidad de vida.
        </p>
        <img src="asset/objetivo.png" alt="Imagen objetivo" class="section-img">
    `,
    cierre: `
        <h3>Cierre</h3>
        <p>
            Este proyecto representa una nueva forma de entender la glucosa en sangre: no solo como un número, sino como un sistema dinámico que puede ser analizado y acompañado con tecnología. "Por un día más" une ciencia, computación y salud para ofrecer una herramienta útil, humana y cercana.
        </p>
        <img src="asset/cierre.png" alt="Imagen eslogan" class="section-img">
    `
};

// FUNCIÓN PARA MOSTRAR IMAGEN INICIAL
function mostrarContenidoInicial() {
    infoDisplay.style.opacity = 0;
    setTimeout(() => {
        infoDisplay.innerHTML = `
            <img src="asset/logo.png" alt="Imagen inicial" class="info-img">
            <p>Haz clic en un apartado para ver su contenido.</p>
        `;
        infoDisplay.style.opacity = 1;
    }, 300);
}

// BOTONES DEL SUBMENÚ
botones.forEach(btn => {
    btn.addEventListener('click', () => {

        botones.forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');

        infoDisplay.style.opacity = 0;
        setTimeout(() => {
            infoDisplay.innerHTML = info[btn.dataset.info];
            infoDisplay.style.opacity = 1;
        }, 300);
    });
});



// MENÚ DESPLEGABLE
menuPrincipal.addEventListener('click', () => {
    // Alternar submenú
    const estaAbierto = submenu.style.display === 'flex';
    submenu.style.display = estaAbierto ? 'none' : 'flex';

    // SIEMPRE reiniciar el panel derecho
    mostrarContenidoInicial();
});


// NAVEGACIÓN
inicioLink.addEventListener('click', e => {
    e.preventDefault();
    bienvenida.scrollIntoView({ behavior: 'smooth' });
});

conocenosLink.addEventListener('click', e => {
    e.preventDefault();
    conocenos.scrollIntoView({ behavior: 'smooth' });
    mostrarContenidoInicial();
});

function actualizarPanel(contenidoHTML) {
    infoDisplay.classList.add('oculto');

    setTimeout(() => {
        infoDisplay.innerHTML = contenidoHTML;
        infoDisplay.classList.remove('oculto');
    }, 300);
}

window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    nav.classList.toggle("scrolled", window.scrollY > 50);
});



