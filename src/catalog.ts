export type Place = { id: string; name: string; description: string }
export type Destination = {
  id: string
  name: string
  province: string
  image: string
  description: string
  wikidataId: string
  places: Place[]
}

export const destinations: Destination[] = [
  {
    id: 'bariloche',
    name: 'Bariloche',
    province: 'Río Negro',
    image: 'bariloche',
    description: 'Lagos, bosques y senderos al pie de los Andes patagónicos.',
    wikidataId: 'Q47772',
    places: [
      {
        id: 'campanario',
        name: 'Cerro Campanario',
        description:
          'Subí al mirador para ver los lagos y las montañas de Circuito Chico.',
      },
      {
        id: 'nahuel-huapi',
        name: 'Lago Nahuel Huapi',
        description:
          'Recorré la costa y hacé una pausa en sus playas de piedra.',
      },
    ],
  },
  {
    id: 'mendoza',
    name: 'Mendoza',
    province: 'Mendoza',
    image: 'mendoza',
    description: 'Viñedos, acequias y paseos junto a la cordillera.',
    wikidataId: 'Q44237',
    places: [
      {
        id: 'san-martin',
        name: 'Parque General San Martín',
        description:
          'Caminá junto al lago y descubrí las arboledas del parque.',
      },
      {
        id: 'maipu',
        name: 'Maipú',
        description:
          'Explorá los caminos del vino y reservá una visita a una bodega.',
      },
    ],
  },
  {
    id: 'ushuaia',
    name: 'Ushuaia',
    province: 'Tierra del Fuego',
    image: 'ushuaia',
    description:
      'Montañas fueguinas, bosques australes y costas del canal Beagle.',
    wikidataId: 'Q44254',
    places: [
      {
        id: 'beagle',
        name: 'Canal Beagle',
        description:
          'Acercate al puerto para conocer las opciones de navegación por el canal.',
      },
      {
        id: 'parque-fueguino',
        name: 'Parque Nacional Tierra del Fuego',
        description:
          'Elegí un sendero y recorré los bosques y la costa fueguina.',
      },
    ],
  },
]

export type Stay = {
  id: string
  destination: string
  name: string
  area: string
  kind: string
  image: string
  description: string
  room: string
  capacity: number
  price: number
  rating: number
  reviews: number
  amenities: string[]
  review: string
}
export const stays: Stay[] = [
  {
    id: 'refugio-arrayanes',
    destination: 'bariloche',
    name: 'Refugio Arrayanes',
    area: 'Circuito Chico',
    kind: 'Cabaña',
    image: 'cabana',
    description:
      'Una cabaña entre árboles con cocina equipada y espacio para descansar después de caminar.',
    room: 'Cabaña familiar',
    capacity: 4,
    price: 98000,
    rating: 9.4,
    reviews: 86,
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
    review:
      'La cocina tenía todo para preparar la cena después de las excursiones.',
  },
  {
    id: 'mirador-del-lago',
    destination: 'bariloche',
    name: 'Mirador del Lago',
    area: 'Centro de Bariloche',
    kind: 'Departamento',
    image: 'departamento',
    description:
      'Un departamento luminoso cerca del centro, con cocina propia y acceso a la costanera.',
    room: 'Departamento doble',
    capacity: 2,
    price: 76000,
    rating: 8.9,
    reviews: 118,
    amenities: ['Wi-Fi', 'Cocina'],
    review: 'Pudimos movernos a pie por el centro durante toda la estadía.',
  },
  {
    id: 'patio-de-cuyo',
    destination: 'mendoza',
    name: 'Patio de Cuyo',
    area: 'Ciudad de Mendoza',
    kind: 'Hotel',
    image: 'hotel',
    description:
      'Un hotel urbano con desayuno y patio, a pocas cuadras de plazas y restaurantes.',
    room: 'Habitación doble',
    capacity: 2,
    price: 82000,
    rating: 9.1,
    reviews: 134,
    amenities: ['Wi-Fi', 'Desayuno'],
    review: 'El desayuno temprano nos dejó aprovechar los paseos del día.',
  },
  {
    id: 'casa-del-vinedo',
    destination: 'mendoza',
    name: 'Casa del Viñedo',
    area: 'Maipú',
    kind: 'Casa',
    image: 'chalet',
    description:
      'Una casa amplia para compartir, con estacionamiento y cocina en la zona de viñedos.',
    room: 'Casa completa',
    capacity: 6,
    price: 146000,
    rating: 9.6,
    reviews: 53,
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
    review: 'El espacio común fue ideal para compartir las comidas en familia.',
  },
  {
    id: 'hosteria-del-canal',
    destination: 'ushuaia',
    name: 'Hostería del Canal',
    area: 'Costa del Beagle',
    kind: 'Hostería',
    image: 'hosteria',
    description:
      'Una hostería cálida con desayuno, cerca de los paseos por la costa.',
    room: 'Habitación triple',
    capacity: 3,
    price: 105000,
    rating: 9.2,
    reviews: 92,
    amenities: ['Wi-Fi', 'Desayuno', 'Estacionamiento'],
    review: 'Volver a una habitación cálida después del paseo fue un placer.',
  },
  {
    id: 'suite-austral',
    destination: 'ushuaia',
    name: 'Suite Austral',
    area: 'Centro de Ushuaia',
    kind: 'Hotel',
    image: 'suite',
    description:
      'Una suite para dos con desayuno y acceso a pie a los comercios del centro.',
    room: 'Suite doble',
    capacity: 2,
    price: 121000,
    rating: 9.5,
    reviews: 71,
    amenities: ['Wi-Fi', 'Desayuno'],
    review:
      'La ubicación nos permitió caminar hasta el puerto con tranquilidad.',
  },
]

export const destinationFor = (id: string) =>
  destinations.find((item) => item.id === id)!
export const photo = (name: string) => '/fotos/' + name + '.webp'
export const money = (value: number) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value)
