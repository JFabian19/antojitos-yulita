import type { MenuConfig } from "./types";

/**
 * CONFIGURACIÓN DE LA CARTA DIGITAL (React Version)
 * Modifica estos valores para personalizar el branding, colores y datos de tu restaurante.
 */
export const MENU_CONFIG: MenuConfig = {
  // BRANDING GENERAL
  branding: {
    restaurantName: "Antojitos Yulita",
    slogan: "¡Tu antojo preferido, está aquí!",
    logoUrl: "/logo.png", // Imagen generada del logo
    coverImage: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=1200&q=80", // Pollo frito crocante premium como cover
    socials: {
      whatsapp: "https://wa.me/51928964311"
    }
  },

  // PALETA DE COLORES Y DISEÑO (Basados en Identidad)
  theme: {
    primaryColor: "#FFB800",       // Amarillo vibrante
    secondaryColor: "#FF6A00",     // Naranja vibrante
    bgColor: "#111111",            // Fondo negro suave
    cardBgColor: "#0B0B0B",        // Fondo de tarjeta negro oscuro
    textColor: "#ffffff",          // Blanco para máximo contraste
    textMutedColor: "#a3a3a3",     // Gris medio
    borderRadius: "20px",          // Redondeado amigable/kawaii
    fontFamily: "'Poppins', sans-serif" // Tipografía base limpia
  },

  // CONFIGURACIÓN DE LA TIENDA / PEDIDOS
  store: {
    whatsappNumber: "51928964311", // WhatsApp del negocio
    currency: "S/",
    enableCart: true,
    tax: 0.00,
    deliveryCost: 0.00
  },

  // CONFIGURACIÓN DE LA FUENTE DE DATOS
  dataSource: {
    type: "local",
    sheetsUrl: "" 
  }
};
