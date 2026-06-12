/**
 * ========================================================================
 * COMPORTAMIENTO INTERACTIVO - PABLO A. SORZOLI (ELECTRICISTA)
 * Este archivo maneja las animaciones y la lógica del formulario.
 * Está diseñado para ser simple de leer y modificar por cualquiera.
 * ========================================================================
 */

// CONFIGURACIÓN CENTRAL - ¡Edita este número con tu teléfono real de WhatsApp!
// Código de Argentina: 54 + prefijo móvil sin 15 (ej: 911) + número. Ej: 5491133334444
const WHATSAPP_NUMBER = "5491155979189"; 

document.addEventListener("DOMContentLoaded", () => {
  // 1. AÑO DINÁMICO EN EL PIE DE PÁGINA
  initDynamicYear();

  // 2. HEADER ADAPTATIVO AL HACER SCROLL
  initStickyHeader();

  // 3. MENÚ DE NAVEGACIÓN MÓVIL (HAMBURGUESA)
  initMobileMenu();

  // 4. ACORDEÓN DE PREGUNTAS FRECUENTES (FAQs)
  initFaqAccordion();

  // 5. GENERADOR DE PRESUPUESTOS Y ENVIADOR A WHATSAPP
  initQuoteForm();
  
  // Inicializar íconos de Lucide en caso de que usemos el JS CDN
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

/**
 * Coloca el año actual de forma automática en el footer.
 */
function initDynamicYear() {
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/**
 * Añade una clase al header al hacer scroll hacia abajo para ponerlo semitransparente con sombra.
 */
function initStickyHeader() {
  const header = document.querySelector(".sticky-header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  // Ejecutamos una vez al cargar por si el usuario ya está con scroll
  handleScroll();
  window.addEventListener("scroll", handleScroll);
}

/**
 * Controla la apertura y cierre del menú móvil de navegación.
 */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuLinks = document.querySelectorAll(".mobile-menu-link");

  if (!menuBtn || !mobileMenu) return;

  const toggleMenu = () => {
    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", !isExpanded);
    
    if (!isExpanded) {
      // Abrir menú
      mobileMenu.classList.remove("hidden");
      // Forzar reflow para animación si la hubiera
      setTimeout(() => {
        mobileMenu.classList.remove("opacity-0", "-translate-y-4");
      }, 10);
    } else {
      // Cerrar menú
      mobileMenu.classList.add("opacity-0", "-translate-y-4");
      setTimeout(() => {
        mobileMenu.classList.add("hidden");
      }, 200);
    }
  };

  menuBtn.addEventListener("click", toggleMenu);

  // Cerrar el menú al presionar un enlace de la sección
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.classList.add("opacity-0", "-translate-y-4");
      setTimeout(() => {
        mobileMenu.classList.add("hidden");
      }, 200);
    });
  });
}

/**
 * Comportamiento interactivo suave para el acordeón de preguntas frecuentes.
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const header = item.querySelector(".faq-header");
    const content = item.querySelector(".faq-content");

    if (!header || !content) return;

    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Opcional: Cerrar todos los demás antes de abrir el actual (efecto acordeón puro)
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
          const otherContent = otherItem.querySelector(".faq-content");
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      if (!isActive) {
        item.classList.add("active");
        // Ajustamos la altura máxima dinámicamente con scrollHeight para que la transición de CSS funcione
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        item.classList.remove("active");
        content.style.maxHeight = null;
      }
    });
  });
}

/**
 * Toma los datos del formulario de contacto y genera un link personalizado para enviar directamente a WhatsApp.
 */
function initQuoteForm() {
  const form = document.getElementById("presupuesto-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evitamos que refresque la pantalla

    // Captura de datos de los inputs
    const name = document.getElementById("form-name").value.trim();
    const address = document.getElementById("form-address").value.trim() || 'Crucecita o alrededores';
    const service = document.getElementById("form-service").value;
    const details = document.getElementById("form-message").value.trim();

    // Validación básica adicional
    if (!name || !details) {
      alert("Por favor, completa los campos requeridos (Nombre y Detalle del problema).");
      return;
    }

    // Creación de un mensaje bien armado y prolijo con formato para WhatsApp (*negrita*, saltos de línea)
    let message = `⚡ *CONSULTA DESDE LA WEB - PABLO SORZOLI* ⚡\n\n`;
    message += `👤 *Cliente:* ${name}\n`;
    message += `📍 *Ubicación:* ${address}\n`;
    message += `🛠️ *Servicio solicitado:* ${service}\n\n`;
    message += `📝 *Detalle del trabajo o avería:*:\n${details}\n\n`;
    message += `--- `;

    // Codificar el texto para la URL
    const encodedMessage = encodeURIComponent(message);
    
    // Generación del enlace oficial de WhatsApp API
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;

    // Feedback visual rápido (cambia el botón temporalmente)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Redirigiendo a WhatsApp...
    `;

    setTimeout(() => {
      // Abrir en otra pestaña
      window.open(whatsappUrl, "_blank");
      
      // Restaurar el botón original
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      // Mostrar un mensaje de éxito temporal debajo del botón
      showSuccessAlert(form);
    }, 1200);
  });
}

/**
 * Muestra una alerta suave de éxito indicando que se ha abierto WhatsApp.
 */
function showSuccessAlert(formElement) {
  // Comprobar si ya existe una alerta para no duplicarla
  if (document.getElementById("form-success-alert")) return;

  const alertDiv = document.createElement("div");
  alertDiv.id = "form-success-alert";
  alertDiv.className = "mt-4 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm animate-fade-in-up flex items-start gap-3 transition-all duration-300";
  alertDiv.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <div>
      <span class="font-semibold">¡Solicitud preparada con éxito!</span> Por favor, revisa tu aplicación de WhatsApp para enviar el mensaje ya redactado a Pablo. Él te responderá a la brevedad.
    </div>
  `;

  // Insertar después del botón
  formElement.appendChild(alertDiv);

  // Auto-remover en 10 segundos
  setTimeout(() => {
    alertDiv.style.opacity = "0";
    setTimeout(() => {
      alertDiv.remove();
    }, 300);
  }, 10000);
}
