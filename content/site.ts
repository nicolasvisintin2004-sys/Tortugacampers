/**
 * TORTUGA CAMPERS — contenido del sitio
 * ------------------------------------------------------------------
 * Único lugar donde vive el contenido: marca, modelos, specs, precios,
 * opcionales, FAQ, textos y WhatsApp. Las páginas de modelo y los
 * configuradores se generan desde acá.
 *
 * Convenciones:
 *  - `null` en un dato = todavía no lo confirmó el cliente. La interfaz
 *    lo muestra como "[A confirmar]" (o achica la sección si no hay nada).
 *  - `status: "ejemplo"` en un precio = valor de muestra para la demo.
 *    La interfaz lo marca como "valor de ejemplo".
 *  - Las fuentes de cada dato real están comentadas al lado.
 */

/* ------------------------------------------------------------------ */
/* Tipos                                                                */
/* ------------------------------------------------------------------ */

export type Pending = null;
import { driveGalleries, eventGalleries, upcomingRenders } from "@/content/photos";

export const A_CONFIRMAR = "[A confirmar]";

export type ImageKind = "exterior" | "interior" | "detalle";

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: ImageKind;
  /** object-position para recortes (por defecto, centro). */
  focus?: string;
  /** Encuadre distinto en el celular (por ahora solo en la portada del modelo). */
  focusMobile?: string;
};

export type Price = {
  amount: number;
  /** "publicado": lo publicó Tortuga. "ejemplo": valor de muestra de la demo. */
  status: "publicado" | "ejemplo";
  note?: string;
  /**
   * Precio todavía sin definir: tarjetas y página del modelo muestran
   * [A confirmar] y solo el configurador usa el valor, como ejemplo.
   */
  toDefine?: true;
};

export type Cabin = "simple" | "doble";

export type SpecKey =
  | "peso"
  | "largo"
  | "ancho"
  | "alto"
  | "plazas"
  | "agua"
  | "energia";

export type ModelStatus = "disponible" | "lanzamiento" | "proximamente";

export type Model = {
  slug: string;
  name: string;
  line: string;
  status: ModelStatus;
  statusLabel: string;
  /** Para quién es, en una frase. */
  forWho: string;
  /** Bajada del hero de la página del modelo. */
  intro: string;
  price: Price | null;
  hero: SiteImage | null;
  gallery: SiteImage[];
  specs: Record<SpecKey, string | Pending>;
  /** Peso en seco en kg, para el cálculo del configurador. `null` = [A confirmar]. */
  dryWeightKg: number | Pending;
  /** Datos sueltos confirmados que no entran en la tabla base. */
  extraSpecs: { label: string; value: string }[];
  /** Equipamiento propio del modelo, agrupado. Vacío = [A confirmar]. */
  equipment: { title: string; items: string[] }[];
  equipmentNote?: string;
  /** Cabinas confirmadas. `null` = [A confirmar]. */
  cabins: Cabin[] | Pending;
  /** Pick ups confirmadas para este modelo. `null` = [A confirmar]. */
  pickups: string[] | Pending;
  pickupsNote?: string;
  /** Aclaración sobre los opcionales en el configurador de este modelo. */
  optionsNote?: string;
  /** Modelos que se arman de a poco (T-340): opciones de equipamiento inicial. */
  stages?: { name: string; text: string | Pending; price?: number }[];
  /** Sin texto debajo del nombre en la portada del modelo. */
  heroText?: false;
  /** La ficha técnica muestra solo los datos cargados, sin la línea de pendientes. */
  specsComplete?: true;
  /** Texto debajo de la ficha técnica. */
  specsNote?: string;
  /** Opcionales con precio que se listan con asterisco debajo de la ficha. */
  extras?: { name: string; detail?: string; price: number }[];
  /** Sin la sección "Equipamiento de serie". */
  hideEquipment?: true;
  /**
   * Fotos que van pasando en la tarjeta del modelo. Sin dato, la tarjeta usa
   * las primeras fotos de exterior de la galería.
   */
  cardPhotos?: SiteImage[];
  /** Texto de la tarjeta, cuando es distinto del de la portada del modelo. */
  cardText?: string;
  /** Encuadre de la foto en la lista de modelos del configurador. */
  thumbFocus?: string;
  /** Render de un modelo en desarrollo (Discover CS y CS Raptor). */
  teaser?: SiteImage;
  /** Folleto del modelo en PDF, dentro de /public. Sin dato, no aparece el botón. */
  brochure?: string;
};


export type OptionCategoryId = "energia" | "confort" | "bano" | "exterior" | "pickup";

export type OptionIcon =
  | "bateria"
  | "inversor"
  | "starlink"
  | "clima"
  | "climatizador"
  | "calefaccion"
  | "tv"
  | "inodoro"
  | "ducha"
  | "toldo"
  | "gabinete"
  | "rack"
  | "patas"
  | "tray"
  | "suspension"
  | "bumper";

export type ConfigOption = {
  id: string;
  category: OptionCategoryId;
  name: string;
  /** Una línea. */
  description: string;
  /** Precio en la moneda del sitio. */
  price: number;
  /** "publicado": precio real de Tortuga. Sin definir: valor de ejemplo. */
  priceStatus?: "publicado";
  icon: OptionIcon;
  /** Si se define, el opcional solo aparece en esos modelos (slugs). */
  onlyFor?: string[];
  /** Opcionales del mismo grupo se excluyen entre sí (ej.: tipos de inodoro). */
  group?: string;
  /** Peso que suma al camper, en kg. Sin definir = [A confirmar]. */
  weightKg?: number;
};

/* ------------------------------------------------------------------ */
/* Marca y contacto                                                     */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Tortuga Campers",
  shortName: "Tortuga",
  /** Frase que usan en sus posteos del Discover DC. */
  tagline: "Donde termina el asfalto, empieza la aventura.",
  /** Descripción de la portada (texto de Martín, diciembre 2026). */
  description:
    "Diseñamos y fabricamos campers técnicos pensados para aprovechar al máximo las ventajas de tu pick up. Utilizamos materiales ultralivianos y náuticos, como paneles sándwich, PRFV y refuerzos estructurales ubicados estratégicamente, para lograr la mejor combinación entre peso y durabilidad.",
  /** Segundo párrafo de la portada. */
  focus:
    "Nos enfocamos principalmente en la correcta distribución del peso y el centro de gravedad para que disfrutes plenamente la experiencia de viajar.",
  /** Cómo define Martín la marca (mensaje directo, noviembre 2026). */
  positioning:
    "Hacemos proyectos especiales y campers fijos o desmontables, solo para pick ups doble o simple cabina, buscando el centro de gravedad óptimo en cada modelo.",
  currency: "USD",

  /**
   * WHATSAPP
   * Número en formato internacional, sin "+", espacios ni guiones.
   * Martín lo pasó como "+54 155 754 1560" (15 + 5754-1560, área 11):
   * en formato wa.me queda 54 9 11 5754 1560. Si queda vacío, los botones
   * abren WhatsApp con el mensaje armado y dejan elegir el contacto.
   */
  whatsapp: "5491157541560",
  /** Cómo se muestra el número impreso. */
  whatsappDisplay: "+54 9 11 5754-1560",

  /** Mail que pasó Martín para consultas. */
  email: "tortugacampersok@gmail.com",

  instagram: {
    url: "https://instagram.com/tortugacampers",
    handle: "@tortugacampers",
    followers: "15 mil",
  },

  /** Lo pasó Martín (diciembre 2026): la fábrica está en Parque Patricios. */
  location: "Parque Patricios, Buenos Aires, Argentina" as string | Pending,
  /** Visitas a la fábrica. */
  visit: "La fábrica se puede visitar con cita previa. Se coordina por WhatsApp.",

  /** Publicado en Instagram el 8/10/2026 ("Visitanos próximamente en…"). */
  domain: "tortugacampers.com.ar" as string | Pending,

  /** Crédito de la demo. */
  studio: "Visintin Studio",
  studioUrl: "https://visintinstudio.com.ar",
} as const;

/* ------------------------------------------------------------------ */
/* Imágenes (todas del Instagram de Tortuga: fotos y cuadros de reels)  */
/* ------------------------------------------------------------------ */

const ig = "/images/ig";

const frame = (
  path: string,
  alt: string,
  kind: ImageKind,
  focus?: string,
): SiteImage => ({ src: `${ig}/${path}`, alt, width: 720, height: 1280, kind, focus });

const frame34 = (path: string, alt: string, kind: ImageKind): SiteImage => ({
  src: `${ig}/${path}`,
  alt,
  width: 720,
  height: 960,
  kind,
});

const photo = (path: string, alt: string, kind: ImageKind): SiteImage => ({
  src: `${ig}/${path}`,
  alt,
  width: 1440,
  height: 1920,
  kind,
});

export const images = {
  logo: { src: `${ig}/logo.png`, width: 555, height: 184 },
  logoT: { src: `${ig}/logo-t.png`, width: 216, height: 394 },

  dc: {
    hero: frame(
      "discover-dc/hero.jpg",
      "Camper Discover DC gris montado sobre una Toyota Hilux blanca doble cabina, visto desde abajo.",
      "exterior",
      "50% 35%",
    ),
    perfil: frame(
      "discover-dc/perfil.jpg",
      "Discover DC de perfil sobre una Toyota Hilux: el módulo queda apoyado sobre el eje trasero.",
      "exterior",
      "50% 45%",
    ),
    patas: frame(
      "discover-dc/patas.jpg",
      "Módulo Discover DC desmontado, apoyado sobre sus cuatro patas.",
      "exterior",
      "50% 60%",
    ),
    letras: frame(
      "discover-dc/letras.jpg",
      "Detalle del casco gris de PRFV con la palabra Discover y una ventana lateral.",
      "detalle",
      "40% 40%",
    ),
    trasera: frame(
      "discover-dc/trasera.jpg",
      "Parte trasera del Discover DC con el logo de Tortuga Campers, una bicicleta y dos palas montadas.",
      "detalle",
    ),
    tray: frame(
      "discover-dc/tray.jpg",
      "Toyota Hilux doble cabina con el tray de carga a la vista y el módulo camper al fondo.",
      "exterior",
      "70% 50%",
    ),
    hilux: frame(
      "discover-dc/hilux.jpg",
      "Toyota Hilux con tray de carga en primer plano y el módulo Discover DC sobre sus patas detrás.",
      "exterior",
      "50% 60%",
    ),
    // Carrusel del lanzamiento (Instagram, octubre 2026), en alta resolución.
    exterior: photo(
      "discover-dc/exterior.jpg",
      "Discover DC gris con la palabra Discover montado sobre una Toyota Hilux blanca doble cabina, visto de tres cuartos.",
      "exterior",
    ),
    modulo: photo(
      "discover-dc/modulo.jpg",
      "Módulo Discover DC desmontado, parado sobre sus cuatro patas elevables junto al río.",
      "exterior",
    ),
    interior: photo(
      "discover-dc/interior.jpg",
      "Interior del Discover DC: cama principal al fondo, anafe doble y bacha en primer plano y claraboya en el techo.",
      "interior",
    ),
    comedor: photo(
      "discover-dc/comedor.jpg",
      "Comedor del Discover DC con mesa, asientos tapizados y dos ventanas.",
      "interior",
    ),
    cama: photo(
      "discover-dc/cama.jpg",
      "Cama principal del Discover DC con ventanas a los costados y luces LED en el techo.",
      "interior",
    ),
    camaPrincipal: photo(
      "discover-dc/cama-principal.jpg",
      "Cama principal del Discover DC con alacena superior y ventana.",
      "interior",
    ),
    cocina: photo(
      "discover-dc/cocina.jpg",
      "Cocina del Discover DC: anafe doble, bacha con tabla de madera, monocomando y alacenas.",
      "interior",
    ),
    camaSecundaria: photo(
      "discover-dc/cama-secundaria.jpg",
      "Comedor del Discover DC sin la mesa, con los asientos unidos.",
      "interior",
    ),
    banoPuerta: photo(
      "discover-dc/bano-puerta.jpg",
      "Baño del Discover DC visto desde la puerta: inodoro y calefón de 6 litros.",
      "interior",
    ),
    // Propuesta comercial en PDF que pasó Tortuga.
    frente: {
      src: `${ig}/discover-dc/frente.jpg`,
      alt: "Discover DC montado sobre una Toyota Hilux blanca, visto de frente.",
      width: 1172,
      height: 1758,
      kind: "exterior",
    },
    mesa: frame(
      "discover-dc/mesa.jpg",
      "Mesa del comedor del Discover DC desplegada entre los asientos.",
      "interior",
    ),
    especiero: frame(
      "discover-dc/especiero.jpg",
      "Detalle de la mesada con estante curvo y frascos de especias.",
      "detalle",
    ),
    ventana: frame(
      "discover-dc/ventana.jpg",
      "Ventana del comedor del Discover DC abierta al río.",
      "detalle",
    ),
    bano: photo(
      "discover-dc/bano.jpg",
      "Baño del Discover DC con inodoro, ducha con piso de madera y calefón de 6 litros.",
      "interior",
    ),
    victron: photo(
      "discover-dc/victron.jpg",
      "Regulador solar Victron SmartSolar MPPT 100/30 y cargador Victron Blue Smart instalados en el camper.",
      "detalle",
    ),
  },

  t350: {
    exterior: frame34(
      "t-350/exterior.jpg",
      "Camper T-350 con gráfica de montañas montado sobre una Nissan Frontier blanca.",
      "exterior",
    ),
    trasera: frame34(
      "t-350/trasera.jpg",
      "T-350 visto desde atrás sobre una Nissan Frontier, con la puerta de acceso.",
      "exterior",
    ),
    cabover: frame34(
      "t-350/cabover.jpg",
      "Detalle del frente del T-350 con el logo de Tortuga Campers y una ventana.",
      "detalle",
    ),
    duchador: frame34(
      "t-350/duchador.jpg",
      "Duchador exterior frío-calor del T-350.",
      "detalle",
    ),
    interior: photo(
      "t-350/interior.jpg",
      "Interior del T-350: cama principal, heladera Dometic bajo mesada y mesa del comedor.",
      "interior",
    ),
    cocina: photo(
      "t-350/cocina.jpg",
      "Cocina del T-350 con anafe doble y bacha Dometic y heladera bajo mesada.",
      "interior",
    ),
    heladera: photo(
      "t-350/heladera.jpg",
      "Heladera Dometic de 80 litros del T-350, abierta.",
      "detalle",
    ),
    comedor: photo(
      "t-350/comedor.jpg",
      "Comedor del T-350 con asientos tapizados en gris y ventana.",
      "interior",
    ),
    cama: photo(
      "t-350/cama.jpg",
      "Cama principal del T-350 con tres ventanas y climatizador de techo.",
      "interior",
    ),
    mesa: photo(
      "t-350/mesa.jpg",
      "Mesa del T-350 sobre soporte tipo Lagun, junto a la llave de corte general.",
      "detalle",
    ),
    bano: photo(
      "t-350/bano.jpg",
      "Baño del T-350 con vanitory, calefón de 6 litros e inodoro.",
      "interior",
    ),
  },
} as const;

/* ------------------------------------------------------------------ */
/* Modelos                                                              */
/* ------------------------------------------------------------------ */

export const specLabels: Record<SpecKey, string> = {
  peso: "Peso",
  largo: "Largo",
  ancho: "Ancho",
  alto: "Alto",
  plazas: "Plazas",
  agua: "Agua",
  energia: "Energía",
};

/** Carrocería del Discover DC, que también usan el T-350 y el T-380. */
const discoverBody = [
  "Carrocería fabricada íntegramente en panel sándwich (PRFV + PUR + PRFV)",
  "Material importado de alto impacto, con propiedades acústicas, térmicas e ignífugas",
  "Terminaciones exteriores en ángulo L de PRFV y punteras reforzadas",
  "Carpintería premium",
];

/**
 * Equipamiento del T-350 y el T-380 (mensaje de Martín, diciembre 2026).
 * Entre los dos cambian la cama secundaria y la batería.
 */
function lineaTortugaEquipment({
  secondaryBed,
  battery,
}: {
  secondaryBed: string;
  battery: string;
}): Model["equipment"] {
  return [
    // Igual que en el Discover DC (pedido de Martín, 22/12/2026).
    {
      title: "Carrocería",
      items: discoverBody,
    },
    {
      title: "Cocina",
      items: [
        "Heladera de 80 litros, 12 V a compresor, con freezer",
        "Mesada con anafe, bacha y monocomando con agua fría y caliente",
        "Cajones y espacio de guardado",
        "Garrafa de gas envasado de 3 kg",
      ],
    },
    {
      title: "Baño y agua",
      items: [
        "Ducha y vanitory interior",
        "Inodoro portátil",
        "Calefón de 6 litros sin llama piloto",
        "Bomba de agua de 5 L/min",
        "Claraboya con extractor y luces LED",
        "Tanque de aguas blancas de 90 L y de aguas grises de 90 L",
        "Medidor de niveles de tanques",
        "Espejo y accesorios de baño",
      ],
    },
    {
      title: "Descanso",
      items: [
        "Cama principal de 1,50 × 1,95 m",
        "Base de mesa tipo Lagun",
        `Comedor que se transforma en cama secundaria de ${secondaryBed}`,
        "Colchones y asientos de alta densidad tapizados en pana lavable",
        "Piso de PVC de alto tránsito",
        "Amplias alacenas y lugar de guardado",
        "Iluminación interior LED",
      ],
    },
    {
      title: "Instalación eléctrica",
      items: [
        "Panel solar de 380 W",
        "Regulador de carga, cargador inteligente y protector de batería Victron Energy",
        battery,
        "Instalación de 220 V con entrada exterior, llaves térmicas y disyuntor",
        "Cargador USB doble y puerto para Starlink",
        "Medidor de niveles de tanques y llave de corte general",
      ],
    },
    {
      title: "Exterior",
      items: [
        "Puerta importada con mosquitero",
        "Pintura exterior epoxi tipo Raptor",
        "Ventanas elevables con vidrio templado, mosquitero y blackout",
        "3 reflectores exteriores LED",
        "4 patas mecánicas elevables",
      ],
    },
  ];
}

export const models: Model[] = [
  {
    // Textos, opciones, precios y ficha: mensaje de Martín del 12/9/2026.
    slug: "t-340",
    name: "T-340",
    line: "Línea Tortuga",
    status: "disponible",
    statusLabel: "Disponible",
    forWho:
      "Sabemos que cada viaje es distinto y cada sueño tiene su propio ritmo. Por eso, te ofrecemos tres opciones de equipamiento inicial para que salgas a la ruta desde el día 0 y lo vayas armando a tu medida, según tu presupuesto y lo que realmente necesites en el camino.",
    intro: "",
    heroText: false,
    price: { amount: 14980, status: "publicado" },
    // Fotos: carpeta "T·340" que mandó Martín el 22/12/2026. La primera es el render.
    // En el celular la portada se ve apaisada: se sube el encuadre para que el
    // texto del render ("Kit básico de fábrica") no quede debajo del nombre.
    hero: { ...driveGalleries["t-340"][0], focusMobile: "center 30%" },
    cardPhotos: driveGalleries["t-340"],
    gallery: driveGalleries["t-340"],
    dryWeightKg: 330,
    specs: {
      peso: "330 kg",
      largo: "3,40 m",
      ancho: "2,00 m",
      alto: "3,00 m sobre el vehículo",
      plazas: null,
      agua: null,
      energia: null,
    },
    extraSpecs: [{ label: "Altura interior", value: "1,95 m" }],
    specsComplete: true,
    specsNote:
      "Estructura autoportante fabricada íntegramente en panel sándwich importado PRFV 2,5 mm + PIR + PRFV 2,5 mm, de 60 mm y 30 mm de espesor, con refuerzos internos ubicados en puntos estratégicos. + Liviano + acústico + térmico + resistente e ignífugo.",
    extras: [
      {
        name: "Ventanas importadas",
        detail: "Doble acrílico, mosquitero y blackout incorporados en el marco.",
        price: 980,
      },
      { name: "Pintura exterior epoxy, color a elección", price: 980 },
    ],
    hideEquipment: true,
    equipment: [],
    stages: [
      {
        name: "Opción 1",
        text: "Camper, puerta importada con mosquitero, 4 patas mecánicas e instalación de tubos de cableado.",
        price: 14980,
      },
      {
        name: "Opción 2",
        text: "Camper, puerta importada con mosquitero, 4 patas mecánicas, instalación de tubos de cableado e instalación de 4 ventanas de vidrio templado con mosquitero: 2 de 600 × 300 mm y 2 de 800 × 500 mm.",
        price: 15570,
      },
      {
        name: "Opción 3",
        text: "Camper, puerta importada con mosquitero, 4 patas mecánicas, instalación de tubos de cableado, instalación de 4 ventanas de vidrio templado con mosquitero (2 de 600 × 300 mm y 2 de 800 × 500 mm), módulo de baño completo, claraboya LED y extractor.",
        price: 16740,
      },
    ],
    cabins: null,
    pickups: null,
  },
  {
    // Fuente: posteo del 6/5/2026 y reel de recorrido del T-350. Medidas: ficha
    // técnica del folleto "T-350 inventario completo" (PDF de Tortuga, dic. 2026).
    // Textos, plazas, camas y equipamiento: mensaje de Martín de diciembre 2026.
    slug: "t-350",
    name: "T-350",
    line: "Línea Tortuga",
    status: "disponible",
    statusLabel: "Disponible",
    forWho:
      "El modelo T-350 viene completamente equipado, ideal para dos adultos y un menor. Pesa 650 kg bien distribuidos sobre el eje trasero del vehículo. Cocina, baño, cama principal, sector comedor y cama secundaria incluidos, con posibilidad de personalizar y agregar accesorios.",
    intro: "",
    // Precio a definir por Martín: el configurador usa este valor como ejemplo.
    price: { amount: 28000, status: "ejemplo", toDefine: true },
    hero: images.t350.exterior,
    // En la lista del configurador la foto se ve apaisada: se baja para mostrar menos cielo.
    thumbFocus: "center 85%",
    cardPhotos: [3, 15, 2, 16, 1].map((n) => driveGalleries["t-350"][n - 1]),
    gallery: driveGalleries["t-350"],
    dryWeightKg: 650,
    specs: {
      peso: "650 kg en seco",
      largo: "3,50 m",
      ancho: "2,00 m (exterior)",
      alto: "3,00 m sobre el vehículo",
      plazas: "2 adultos + 1 menor",
      agua: "90 L de aguas blancas + 90 L de aguas grises",
      energia: "Panel solar de 380 W + batería de gel de ciclo profundo de 100 Ah",
    },
    extraSpecs: [
      { label: "Cama principal", value: "1,50 × 1,95 m" },
      { label: "Cama secundaria", value: "0,70 × 1,95 m (comedor convertible)" },
      { label: "Altura interior", value: "1,95 m" },
    ],
    equipment: lineaTortugaEquipment({
      secondaryBed: "0,70 × 1,95 m",
      battery: "Batería de gel de ciclo profundo de 100 Ah",
    }),
    optionsNote: "Disponibilidad de cada opcional en el T-350 [A confirmar].",
    brochure: "/folletos/tortuga-campers-t-350.pdf",
    cabins: ["doble"],
    pickups: [
      "Toyota Hilux",
      "Volkswagen Amarok",
      "Ford Ranger",
      "Chevrolet S10",
      "Nissan Frontier",
      "Renault Alaskan",
      "Ford Raptor",
      "RAM",
    ],
  },
  {
    // Textos, ficha y equipamiento: mensaje de Martín de diciembre 2026. Ancho,
    // alto, agua y altura interior: "igual que el T-350".
    slug: "t-380",
    name: "T-380",
    line: "Línea Tortuga",
    status: "disponible",
    statusLabel: "Disponible",
    forWho:
      "El modelo T-380 viene completamente equipado, ideal para dos adultos y dos menores. Pesa 680 kg bien distribuidos sobre el eje trasero del vehículo. Cocina, baño, cama principal, sector comedor y cama secundaria incluidos, con posibilidad de personalizar y agregar accesorios.",
    intro: "",
    // Precio a definir por Martín: el configurador usa este valor como ejemplo.
    price: { amount: 30000, status: "ejemplo", toDefine: true },
    // Encuadre más abajo: se ve más el camper y menos cielo (pedido de Martín).
    hero: {
      ...driveGalleries["t-380"][0],
      alt: "T-380 sobre una Toyota Hilux blanca, en la nieve.",
      focus: "center 68%",
    },
    cardPhotos: [1, 3, 4, 5, 7].map((n) => driveGalleries["t-380"][n - 1]),
    gallery: driveGalleries["t-380"],
    dryWeightKg: 680,
    specs: {
      peso: "680 kg en seco",
      largo: "3,80 m",
      ancho: "2,00 m (exterior)",
      alto: "3,00 m sobre el vehículo",
      plazas: "2 adultos + 2 menores",
      agua: "90 L de aguas blancas + 90 L de aguas grises",
      energia: "Panel solar de 380 W + batería de litio de 100 Ah",
    },
    extraSpecs: [
      { label: "Cama principal", value: "1,50 × 1,95 m" },
      { label: "Cama secundaria", value: "0,90 × 1,95 m (comedor convertible)" },
      { label: "Altura interior", value: "1,95 m" },
    ],
    equipment: lineaTortugaEquipment({
      secondaryBed: "0,90 × 1,95 m",
      battery: "Batería de litio de 100 Ah",
    }),
    optionsNote: "Disponibilidad de cada opcional en el T-380 [A confirmar].",
    cabins: null,
    pickups: null,
  },
  {
    // Fuente: propuesta comercial "Discover DC — inventario completo" (PDF que
    // pasó Tortuga, noviembre 2026) + posteos y reels del lanzamiento.
    slug: "discover-dc",
    name: "Discover DC",
    line: "Línea Discover",
    status: "lanzamiento",
    statusLabel: "Lanzamiento",
    // Textos de la tarjeta y de la portada: mensaje de Martín del 22/12/2026.
    forWho:
      "DC, por sus siglas para doble cabina, va alojado sobre un tray de carga que duplica el espacio interno y la distribución del equipamiento de un camper convencional.",
    cardText:
      "La célula va alojada sobre un tray de carga, también conocido como plataforma australiana, que reemplaza la caja original duplicando el espacio de carga, tanto con la célula camper colocada como sin ella.",
    intro: "",
    price: {
      amount: 35900,
      status: "publicado",
      note: "Valor de lista con equipamiento de serie. Tray de carga completo: USD 5.200 aparte. Valores + IVA en caso de ser facturados.",
    },
    hero: images.dc.exterior,
    cardPhotos: [3, 12, 18, 11, 13].map((n) => driveGalleries["discover-dc"][n - 1]),
    gallery: driveGalleries["discover-dc"],
    dryWeightKg: 790,
    specs: {
      peso: "790 kg en seco",
      largo: "3,80 m",
      ancho: "2,00 m (exterior)",
      alto: "3,00 m sobre el vehículo",
      plazas: "4 personas",
      agua: "90 L de aguas blancas + 90 L de aguas grises",
      energia: "Panel solar de 420 W + batería de litio de 100 Ah",
    },
    extraSpecs: [
      { label: "Altura interior", value: "1,95 m" },
      { label: "Cama principal", value: "1,40 × 1,95 m" },
      { label: "Cama secundaria", value: "1,00 × 1,95 m" },
      { label: "Carrocería", value: "Panel sándwich PRFV + poliuretano + PRFV" },
    ],
    equipment: [
      {
        title: "Carrocería",
        items: discoverBody,
      },
      {
        title: "Cocina",
        items: [
          "Heladera de 80 litros, 12 V a compresor, con freezer",
          "Anafe doble, bacha y monocomando",
          "Base de mesa elevable",
          "Garrafa de gas envasado de 3 kg",
        ],
      },
      {
        title: "Baño y agua",
        // Baño, Descanso y Exterior: correcciones de Martín del 22/12/2026.
        items: [
          "Receptáculo con ducha interior",
          "Cortina plegable en el receptáculo de ducha",
          "Inodoro portátil",
          "Calefón de 6 litros sin llama piloto",
          "Bomba de agua de 5 L/min",
          "Claraboya con extractor y luces LED",
          "Tanque de aguas blancas de 90 L y de aguas grises de 90 L",
          "Espejo y accesorios de baño",
        ],
      },
      {
        title: "Descanso",
        items: [
          "Cama principal de 1,40 × 1,95 m y secundaria de 1,00 × 1,95 m",
          "Colchones y asientos de alta densidad tapizados en pana lavable",
          "Piso de PVC de alto tránsito",
          "Amplias alacenas y lugar de guardado",
          "Iluminación interior LED",
        ],
      },
      {
        title: "Instalación eléctrica",
        items: [
          "Panel solar de 420 W",
          "Regulador de carga y cargador inteligente Victron Energy",
          "Batería de litio de 100 Ah",
          "Instalación de 220 V con entrada exterior, llaves térmicas y disyuntor",
          "Fusileras independientes y llave de corte general",
          "Cargador USB doble y puerto para Starlink",
          "Medidor de niveles de tanques",
        ],
      },
      {
        title: "Exterior",
        items: [
          "Puerta importada con mosquitero",
          "Pintura exterior tipo Raptor",
          "Ventanas elevables con vidrio templado, mosquitero y blackout",
          "2 reflectores exteriores LED",
          "4 patas elevables",
        ],
      },
    ],
    cabins: ["doble"],
    pickups: [
      "Toyota Hilux",
      "Volkswagen Amarok",
      "Ford Ranger",
      "Chevrolet S10",
      "Nissan Frontier",
      "Renault Alaskan",
      "Ford Raptor",
    ],
    pickupsNote:
      "En la propuesta del Discover DC figuran Hilux, Amarok, Ranger, S10, Frontier, Alaskan y Raptor, entre otras. Mandanos tu consulta y lo revisamos.",
  },
  {
    slug: "discover-cs",
    name: "Discover CS",
    teaser: upcomingRenders["discover-cs"],
    line: "Línea Discover",
    status: "proximamente",
    statusLabel: "Próximamente",
    forWho: "En desarrollo.",
    intro: "Estamos desarrollando el Discover CS. Dejanos tu WhatsApp y te avisamos cuando salga.",
    price: null,
    hero: null,
    gallery: [],
    dryWeightKg: null,
    specs: {
      peso: null,
      largo: null,
      ancho: null,
      alto: null,
      plazas: null,
      agua: null,
      energia: null,
    },
    extraSpecs: [],
    equipment: [],
    cabins: null,
    pickups: null,
  },
  {
    slug: "discover-cs-raptor",
    name: "Discover CS Raptor",
    teaser: upcomingRenders["discover-cs-raptor"],
    line: "Línea Discover",
    status: "proximamente",
    statusLabel: "Próximamente",
    forWho: "En desarrollo.",
    intro:
      "Estamos desarrollando el Discover CS Raptor. Dejanos tu WhatsApp y te avisamos cuando salga.",
    price: null,
    hero: null,
    gallery: [],
    dryWeightKg: null,
    specs: {
      peso: null,
      largo: null,
      ancho: null,
      alto: null,
      plazas: null,
      agua: null,
      energia: null,
    },
    extraSpecs: [],
    equipment: [],
    cabins: null,
    pickups: null,
  },
];

export const availableModels = models.filter((m) => m.status !== "proximamente");
export const upcomingModels = models.filter((m) => m.status === "proximamente");
/** Los que tienen configurador: disponibles y con precio base cargado. */
// El T-340 se consulta por opciones: no entra al configurador.
export const configurableModels = availableModels.filter((m) => m.price !== null && !m.stages);
export const isConfigurable = (m: Model) => configurableModels.some((c) => c.slug === m.slug);
export const getModel = (slug: string) => models.find((m) => m.slug === slug);

/* ------------------------------------------------------------------ */
/* Las 5 ventajas (tal como las publican) + equipamiento común          */
/* ------------------------------------------------------------------ */

export const advantages: {
  title: string;
  text: string;
  image: SiteImage;
}[] = [
  {
    title: "El peso va sobre el eje trasero",
    text: "A diferencia de otros modelos, la distribución de peso de nuestros campers está ubicada estratégicamente sobre el eje trasero del vehículo, brindando mejor sensación de manejo tanto en caminos de asfalto como fuera de ruta (off road).",
    image: images.dc.perfil,
  },
  {
    title: "Estructura de última tecnología",
    text: "Célula íntegramente fabricada en panel sándwich importado de 60 y 30 mm de espesor, con interior de PIR (poliisocianurato) y refuerzos internos ubicados estratégicamente, con propiedades acústicas, térmicas, ignífugas y estructurales. Garantiza solidez y perfecta aislación térmica, tanto en temperaturas elevadas como bajo cero.",
    image: images.dc.letras,
  },
  {
    title: "Equipamiento de primeras marcas",
    text: "Utilizamos accesorios en el equipamiento de serie o adicionales de primeras marcas como Dometic y Victron Energy, con garantía internacional, servicio técnico y de posventa.",
    image: images.t350.cocina,
  },
  {
    title: "Energía renovable 100 % autónoma",
    text: "Nuestros campers son 100 % autónomos, con baterías independientes del vehículo, paneles solares, reguladores de carga y cargadores de 220 V o con el alternador del vehículo en marcha. Todo esto garantiza autonomía y autosuficiencia estés donde estés.",
    image: images.dc.victron,
  },
  {
    title: "Interiores con terminaciones premium",
    text: "En Tortuga Campers nos ocupamos de cada detalle. Por eso nuestros interiores están fabricados con materiales y terminaciones premium, con herrajes de cierre suave, cerraduras push lock y cantos ABS de 2 mm en todo el mobiliario.",
    image: images.dc.comedor,
  },
];

/** Lo que es común a todos los modelos (mensaje de Martín, diciembre 2026). */
export const commonEquipment: string[] = [
  "Estructura fabricada en panel sándwich con refuerzos internos",
  "Peso distribuido sobre el eje trasero del vehículo",
  "Equipamiento de primeras marcas",
  "Instalación solar Victron Energy con 5 años de garantía",
  "Monitoreo de carga a distancia vía Bluetooth",
  "Herrajes de cierre suave, cerraduras push lock, cantos ABS de 2 mm y terminaciones premium",
];

/**
 * Fotos de la portada del inicio. PROVISORIAS: Martín va a mandar una carpeta
 * con las que quiere que se vean apenas se abre la página.
 */
export const heroPhotos: SiteImage[] = [
  driveGalleries["discover-dc"][0],
  driveGalleries["t-350"][3],
  driveGalleries["discover-dc"][4],
  driveGalleries["t-380"][1],
  driveGalleries["t-350"][6],
  driveGalleries["discover-dc"][1],
];

export const trustStrip: string[] = [
  "Únicos campers del mercado fabricados íntegramente en panel sándwich",
  "Equipamiento de primeras marcas",
  "Victron Energy",
  "Dometic",
];

/* ------------------------------------------------------------------ */
/* Configurador                                                         */
/* ------------------------------------------------------------------ */

/** Pick ups para el paso 2. Salen de lo que Tortuga publica como compatible. */
export const pickupBrands: { id: string; name: string; models: { id: string; name: string }[] }[] = [
  { id: "toyota", name: "Toyota", models: [{ id: "hilux", name: "Hilux" }] },
  { id: "volkswagen", name: "Volkswagen", models: [{ id: "amarok", name: "Amarok" }] },
  {
    id: "ford",
    name: "Ford",
    models: [
      { id: "ranger", name: "Ranger" },
      { id: "raptor", name: "Raptor" },
    ],
  },
  { id: "chevrolet", name: "Chevrolet", models: [{ id: "s10", name: "S10" }] },
  { id: "nissan", name: "Nissan", models: [{ id: "frontier", name: "Frontier" }] },
  { id: "renault", name: "Renault", models: [{ id: "alaskan", name: "Alaskan" }] },
  { id: "ram", name: "RAM", models: [{ id: "ram", name: "RAM (versión a definir)" }] },
];

export const cabinLabels: Record<Cabin, string> = {
  simple: "Cabina simple",
  doble: "Cabina doble",
};

export const optionCategories: { id: OptionCategoryId; name: string }[] = [
  { id: "pickup", name: "Pick up" },
  { id: "energia", name: "Energía" },
  { id: "confort", name: "Confort" },
  { id: "bano", name: "Baño y agua" },
  { id: "exterior", name: "Exterior" },
];

/**
 * OPCIONALES
 * La lista sale de "Opcionales disponibles" de la propuesta del Discover DC
 * (PDF de Tortuga). Los precios son VALORES DE EJEMPLO, salvo los que
 * tienen `priceStatus: "publicado"`. Cuando estén todos los precios reales,
 * pasar `examplePricing` a `false`.
 */
export const examplePricing = true;

/** Aclaración del paso de opcionales del configurador. */
export const optionsNote =
  "Opcionales de la propuesta del Discover DC. Los precios son valores de ejemplo, salvo el del tray de carga.";

export const options: ConfigOption[] = [
  {
    id: "tray",
    category: "pickup",
    name: "Tray de carga completo",
    description: "La base sobre la que va el módulo: duplica el volumen de una caja convencional.",
    price: 5200,
    priceStatus: "publicado",
    icon: "tray",
    onlyFor: ["discover-dc"],
  },
  {
    id: "suspension-neumatica",
    category: "pickup",
    name: "Suspensión neumática",
    description: "Para la pick up que lleva el camper.",
    price: 1500,
    icon: "suspension",
  },
  {
    id: "bumper",
    category: "pickup",
    name: "Bumper delantero",
    description: "Paragolpes delantero para la pick up.",
    price: 1200,
    icon: "bumper",
  },
  {
    id: "bateria-litio",
    category: "energia",
    name: "Batería extra de litio de 100 Ah",
    description: "Más autonomía para quedarte más días sin enchufe.",
    price: 1100,
    icon: "bateria",
  },
  {
    id: "inversor-victron",
    category: "energia",
    name: "Inversor de 2000 W Victron Energy",
    description: "Para usar equipos de 220 V desde la batería.",
    price: 1300,
    icon: "inversor",
    group: "inversor",
  },
  {
    id: "inversor-importado",
    category: "energia",
    name: "Inversor de 2000 W importado",
    description: "La alternativa al inversor Victron.",
    price: 500,
    icon: "inversor",
    group: "inversor",
  },
  {
    id: "starlink",
    category: "energia",
    name: "Instalación estanca para Starlink",
    description: "Deja todo listo para conectar la antena. No incluye la antena.",
    price: 250,
    icon: "starlink",
  },
  {
    id: "aire-acondicionado",
    category: "confort",
    name: "Aire acondicionado de techo 12 V",
    description: "Para dormir fresco en pleno verano.",
    price: 1800,
    icon: "clima",
  },
  {
    id: "climatizador",
    category: "confort",
    name: "Climatizador con reservorio interno 12 V",
    description: "Refresca el ambiente con el agua de su reservorio.",
    price: 900,
    icon: "climatizador",
  },
  {
    id: "calefactor",
    category: "confort",
    name: "Calefactor a gasoil de 2 kW",
    description: "Calienta el interior con el motor apagado.",
    price: 950,
    icon: "calefaccion",
  },
  {
    id: "tv",
    category: "confort",
    name: "TV LED Smart 12 V con brazo móvil",
    description: "Para ver una película desde la cama o el comedor.",
    price: 450,
    icon: "tv",
  },
  {
    id: "inodoro-seco",
    category: "bano",
    name: "Inodoro seco",
    description: "Reemplaza al inodoro de serie.",
    price: 600,
    icon: "inodoro",
    group: "inodoro",
  },
  {
    id: "inodoro-nautico",
    category: "bano",
    name: "Inodoro náutico con triturador",
    description: "Reemplaza al inodoro de serie.",
    price: 700,
    icon: "inodoro",
    group: "inodoro",
  },
  {
    id: "inodoro-casette",
    category: "bano",
    name: "Inodoro a casette",
    description: "Reemplaza al inodoro de serie.",
    price: 650,
    icon: "inodoro",
    group: "inodoro",
  },
  {
    // El T-350 ya lo trae de serie.
    id: "duchador",
    category: "bano",
    name: "Duchador exterior frío-calor",
    description: "Ducha por fuera del camper, con agua fría y caliente.",
    price: 200,
    icon: "ducha",
    onlyFor: ["t-380", "discover-dc"],
  },
  {
    id: "toldo",
    category: "exterior",
    name: "Toldo lateral manual",
    description: "3,5 m de ancho por 2,5 m de salida.",
    price: 750,
    icon: "toldo",
  },
  {
    id: "gabinete",
    category: "exterior",
    name: "Gabinete metálico exterior de guardado",
    description: "Lugar extra por fuera para herramientas y equipo.",
    price: 400,
    icon: "gabinete",
  },
  {
    id: "portaequipaje",
    category: "exterior",
    name: "Portaequipaje sobre panel solar",
    description: "Carga arriba sin perder el panel.",
    price: 500,
    icon: "rack",
  },
  {
    id: "patas-electricas",
    category: "exterior",
    name: "Patas eléctricas 12 V",
    description: "Patas elevables con accionamiento eléctrico.",
    price: 2000,
    icon: "patas",
  },
];

/** Opcionales disponibles para un modelo. */
export const optionsFor = (slug: string) =>
  options.filter((o) => !o.onlyFor || o.onlyFor.includes(slug));

/** Los 3 opcionales del configurador simplificado del home. */
export const provinces = [
  "Buenos Aires",
  "Ciudad Autónoma de Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
  "Fuera de Argentina",
];

export const timeframes = [
  "Lo antes posible",
  "En 1 a 3 meses",
  "En 3 a 6 meses",
  "Más adelante",
  "Todavía estoy averiguando",
];

/* ------------------------------------------------------------------ */
/* Proceso, exposiciones, FAQ                                            */
/* ------------------------------------------------------------------ */

export const workSteps: { title: string; text: string }[] = [
  {
    title: "Elegís y configurás",
    text: "Dependiendo del tipo de uso que le vas a dar, la cantidad de personas que van a viajar y la autonomía que necesitás, tenemos diferentes opciones para ofrecerte.",
  },
  {
    title: "Presupuesto",
    text: "Una vez definido el modelo, además del equipamiento de serie podés agregarle diferentes opcionales, dependiendo de tus gustos, necesidades y presupuesto.",
  },
  {
    title: "Fabricación",
    text: "Fabricamos tu camper a medida, con las especificaciones previamente definidas. Los plazos de fabricación varían entre 90 y 120 días.",
  },
  {
    title: "Montaje y entrega",
    text: "Una vez terminada la unidad, coordinamos día y horario para que la retires, te explicamos el funcionamiento de cada componente y te entregamos una carpeta con las instrucciones de uso, los manuales del equipamiento y sus respectivas garantías.",
  },
  {
    title: "Servicio de posventa",
    text: "Cada camper que entregamos cuenta con garantía estructural y servicio de posventa: no solamente comprás una unidad, sino que pasás a ser parte de la familia Tortuga Campers.",
  },
];

export const onTheRoad = {
  title: "Tortuga en ruta",
  text: "Eventos, unidades entregadas y el día a día de la fábrica están en nuestro Instagram.",
  items: [
    {
      title: "Expo Rodantear 2026",
      text: "Recorrimos la expo y pasamos por el stand de Verzet para ver lo último en tecnología suiza para el baño del camper.",
      // En su posteo del 24/10/2026 aclaran que este año no fueron expositores oficiales.
      pending: null,
    },
    {
      title: "Discover DC, el lanzamiento",
      text: "El nuevo modelo se presentó montado sobre una Toyota Hilux con tray de carga.",
      pending: null,
    },
    {
      // Fuente: certificado de participación (carpeta EVENTOS del Drive).
      title: "4x4 Off Road Fest 2025",
      text: "Expusimos en el segundo 4x4 Off Road Fest de la República Argentina, el 20 de septiembre de 2025 en el Hotel Wyndham Garden Luján.",
      pending: null,
    },
    {
      // Fuente: fotos del stand (carpeta EVENTOS del Drive).
      title: "Expo Rodantear 2025",
      text: "Estuvimos con nuestro stand.",
      pending: null,
    },
  ],
  /** Fotos de cada evento: salen de la carpeta EVENTOS del Drive. */
  events: eventGalleries,
};

export type FaqTopic = "pickup" | "camper" | "compra";

export const faqTopics: { id: FaqTopic; name: string }[] = [
  { id: "pickup", name: "Tu pick up" },
  { id: "camper", name: "El camper" },
  { id: "compra", name: "Compra y entrega" },
];

export const faq: { q: string; a: string; topic: FaqTopic; pending?: string }[] = [
  {
    q: "¿Sirve para mi pick up?",
    topic: "pickup",
    a: "Hacemos campers fijos o desmontables solo para pick ups, doble o simple cabina, y buscamos el centro de gravedad óptimo en cada modelo. Escribinos con marca, modelo y cabina y te decimos qué modelo le va.",
  },
  {
    q: "¿Hay que modificar la suspensión?",
    topic: "pickup",
    a: "No. El peso del camper va ubicado sobre el eje trasero del vehículo, y eso mejora el manejo y la estabilidad sin necesidad de reforzar la suspensión. El T-350, por ejemplo, pesa 650 kg.",
    pending: "Recomendaciones según la capacidad de carga de cada pick up [A confirmar].",
  },
  {
    q: "¿Necesito papeles o registro especial?",
    topic: "compra",
    a: "El T-350 y el T-380 no hay que homologarlos: cuentan como carga y no modifican la caja de la pick up.",
    pending: "Qué pasa con el T-340 y el Discover DC [A confirmar].",
  },
  {
    q: "¿Se puede desmontar?",
    topic: "pickup",
    a: "Sí. El camper tiene cuatro patas elevables: lo bajás de la pick up, queda apoyado sobre sus patas y la camioneta vuelve a ser tu vehículo de todos los días.",
    pending: "Tiempo de montaje y desmontaje [A confirmar].",
  },
  {
    q: "¿Qué trae de serie?",
    topic: "camper",
    a: "El T-350, el T-380 y el Discover DC traen heladera de 80 litros a compresor, anafe con bacha, baño con ducha, calefón de 6 litros, tanques de 90 L de aguas blancas y grises, panel solar con equipos Victron Energy, instalación de 220 V y cuatro patas elevables. El detalle completo está en la página de cada modelo.",
  },
  {
    q: "¿De qué está hecho?",
    topic: "camper",
    a: "El casco es de PRFV (plástico reforzado con fibra de vidrio) con alma de poliuretano: liviano, sólido y con aislación térmica para el frío y el calor. En el Discover DC la carrocería es íntegramente de panel sándwich PRFV + poliuretano + PRFV, con propiedades acústicas, térmicas e ignífugas.",
  },
  {
    q: "¿Cómo funciona la energía y el monitoreo Victron?",
    topic: "camper",
    a: "El panel solar carga la batería durante el día a través de un regulador Victron Energy, y también podés enchufar el camper a 220 V. Regulador, cargador inteligente y protector de batería son Victron: tienen 5 años de garantía y se monitorean por Bluetooth desde el celular.",
  },
  {
    q: "¿Qué garantía tiene?",
    topic: "compra",
    a: "Todos los componentes Victron Energy tienen 5 años de garantía.",
    pending: "Garantía del casco, la carpintería y el resto del equipamiento [A confirmar].",
  },
  {
    q: "¿Cuáles son los plazos de entrega?",
    topic: "compra",
    a: "Los plazos de fabricación varían entre 90 y 120 días. A veces hay unidades disponibles para entrega inmediata: escribinos y te decimos qué hay hoy.",
  },
  {
    q: "¿Cuáles son las formas de pago?",
    topic: "compra",
    a: "Los precios se publican en dólares. En el Discover DC, los valores son más IVA en caso de ser facturados.",
    pending: "Medios de pago, seña y financiación [A confirmar].",
  },
];

/** Modelos agrupados por línea, en el orden en que aparecen en `models`. */
export const modelLines: { name: string; models: Model[] }[] = models.reduce<
  { name: string; models: Model[] }[]
>((acc, m) => {
  const group = acc.find((g) => g.name === m.line);
  if (group) group.models.push(m);
  else acc.push({ name: m.line, models: [m] });
  return acc;
}, []);

/** Las dos líneas: cada una tiene su página. */
export const lines: {
  name: string;
  href: string;
  /**
   * Bajada de la página de la línea, un párrafo por elemento. Lo que va entre
   * [[ ]] se resalta en amarillo. Sin bajada, la página empieza con los modelos.
   */
  intro?: string[];
}[] = [
  {
    name: "Línea Tortuga",
    href: "/linea-tortuga",
  },
  {
    name: "Línea Discover",
    href: "/linea-discover",
    // Texto de Martín (22/12/2026).
    intro: [
      "Pensada para quienes buscan equilibrio entre [[DIS]]eño, [[CO]]nfort y [[VER]]satilidad: las tres primeras letras de cada palabra describen perfectamente el concepto de esta línea, [[DISCOVER]]. Dentro de este concepto encontrarán tres versiones con características técnicas especiales para cada usuario.",
      "Discover DC (por sus siglas, para doble cabina), Discover CS (para cabina simple) y Discover CS Raptor (con paso directo a cabina). Tres versiones diferentes que tienen el mismo concepto: la distribución de peso equilibrada y el centro de gravedad perfectamente ubicado.",
    ],
  },
];

/** Texto sin las marcas de resaltado [[ ]]. */
export const plainText = (text: string) => text.replace(/\[\[(.+?)\]\]/g, "$1");

export const getLine = (name: string) => lines.find((l) => l.name === name)!;

/** Menú principal. */
export const nav: { label: string; short?: string; href: string }[] = [
  { label: "Línea Tortuga", href: "/linea-tortuga" },
  { label: "Línea Discover", href: "/linea-discover" },
  { label: "Personalizados", href: "/personalizados" },
  { label: "Exposiciones", href: "/exposiciones" },
  { label: "Preguntas frecuentes", short: "Preguntas", href: "/preguntas-frecuentes" },
];

/* ------------------------------------------------------------------ */
/* Personalizados                                                       */
/* ------------------------------------------------------------------ */

export const custom = {
  title: "Personalizados",
  lead: "Si lo que necesitás no está en el catálogo, lo diseñamos con vos.",
  /** Fotos de proyectos especiales: [A confirmar]. Cargar acá cuando lleguen. */
  projects: [] as { title: string; text: string; image: SiteImage }[],
  uses: ["Viajes largos", "Fines de semana", "Trabajo", "Overland", "Otro"],
};

/**
 * UNIDADES ENTREGADAS Y TESTIMONIOS — [A confirmar]
 * Estructura lista para cargar lo que pase Tortuga: foto de la unidad,
 * modelo, pick up, lugar y testimonio con permiso del cliente.
 * Mientras un dato esté en `null`, la interfaz lo muestra como pendiente.
 * Nunca cargar testimonios que no sean reales.
 */
export type Delivery = {
  model: string | Pending;
  pickup: string | Pending;
  place: string | Pending;
  quote: string | Pending;
  client: string | Pending;
  image: SiteImage | Pending;
};

export const deliveries: { title: string; text: string; items: Delivery[] } = {
  title: "Clientes en ruta",
  text: "Unidades entregadas y lo que cuentan quienes ya viajan con su Tortuga.",
  items: [
    { model: "T-350", pickup: null, place: null, quote: null, client: null, image: null },
    { model: "Discover DC", pickup: null, place: null, quote: null, client: null, image: null },
    { model: null, pickup: null, place: null, quote: null, client: null, image: null },
  ],
};
