import { placeReviews, stayReviews, type Review } from './reviews'

export type Place = {
  id: string
  name: string
  description: string
  image: string
  alt: string
  reviews: Review[]
  experience: string
  tip: string
}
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
        image: 'bariloche',
        alt: 'Lagos de Bariloche vistos desde el Cerro Campanario',
        reviews: placeReviews['campanario'],
        experience:
          'Desde la cumbre, recorré los distintos balcones para comparar las vistas de los lagos y reconocer las siluetas de la cordillera. Si te gusta la fotografía, buscá también los encuadres entre los árboles.',
        tip: 'Podés organizar la subida a pie o en aerosilla. Si elegís la aerosilla, consultá su funcionamiento antes de salir.',
        name: 'Cerro Campanario',
        description:
          'Subí al mirador para ver los lagos y las montañas de Circuito Chico.',
      },
      {
        id: 'nahuel-huapi',
        image: 'nahuel-huapi',
        alt: 'Vista del lago Nahuel Huapi',
        reviews: placeReviews['nahuel-huapi'],
        experience:
          'Empezá por la costanera de Bariloche y seguí a pie junto al agua. Alterná los puntos panorámicos con una parada en una playa de piedra para mirar los cambios de luz sobre el lago.',
        tip: 'Elegí un tramo de costa según el tiempo disponible y llevá abrigo para el viento.',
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
        image: 'san-martin',
        alt: 'Parque General San Martín en Mendoza',
        reviews: placeReviews['san-martin'],
        experience:
          'Entrá por los portones del parque y caminá hacia el lago. El paseo combina avenidas arboladas, el rosedal y sectores donde sentarse a descansar junto al agua.',
        tip: 'Para un paseo corto, concentrá la visita en el lago y sus jardines.',
        name: 'Parque General San Martín',
        description:
          'Caminá junto al lago y descubrí las arboledas del parque.',
      },
      {
        id: 'maipu',
        image: 'maipu',
        alt: 'Viñedos de Maipú',
        reviews: placeReviews['maipu'],
        experience:
          'Elegí una bodega de Maipú y recorré los viñedos con un guía. Según la visita, podés conocer la elaboración del vino, entrar a la sala de barricas y terminar con una degustación.',
        tip: 'Coordiná el turno y el traslado con anticipación. Las distancias entre bodegas pueden ser largas a pie.',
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
        image: 'ushuaia',
        alt: 'Vista de Ushuaia desde el canal Beagle',
        reviews: placeReviews['beagle'],
        experience:
          'Desde el puerto de Ushuaia salen navegaciones para observar la costa desde el agua. Algunos circuitos pasan por islotes con aves marinas y por el faro Les Éclaireurs.',
        tip: 'Compará el itinerario de cada operador y confirmá la salida según el viento.',
        name: 'Canal Beagle',
        description:
          'Acercate al puerto para conocer las opciones de navegación por el canal.',
      },
      {
        id: 'parque-fueguino',
        image: 'parque-fueguino',
        alt: 'Paisaje del Parque Nacional Tierra del Fuego',
        reviews: placeReviews['parque-fueguino'],
        experience:
          'Acercate a Bahía Lapataia para caminar por las pasarelas y mirar el encuentro del bosque con el agua. Si querés extender el paseo, elegí uno de los senderos señalizados del parque.',
        tip: 'Consultá en el ingreso qué senderos están habilitados y coordiná el transporte de regreso.',
        name: 'Parque Nacional Tierra del Fuego',
        description:
          'Elegí un sendero y recorré los bosques y la costa fueguina.',
      },
    ],
  },
  {
    id: 'salta',
    name: 'Salta',
    province: 'Salta',
    wikidataId: 'Q36307',
    description: 'Miradores del valle y paseos por el casco histórico.',
    image: 'salta',
    places: [
      {
        id: 'cerro-san-bernardo',
        image: 'cerro-san-bernardo',
        alt: 'Cerro San Bernardo en Salta',
        reviews: placeReviews['cerro-san-bernardo'],
        experience:
          'Desde la cima podés seguir con la vista la cuadrícula de Salta y el valle que la rodea. Recorré los miradores y buscá las plazas e iglesias que conociste en el centro.',
        tip: 'Podés subir por las escalinatas o consultar el servicio de teleférico desde el parque San Martín.',
        name: 'Cerro San Bernardo',
        description: 'Subí a los miradores para descubrir Salta desde arriba.',
      },
      {
        id: 'plaza-9-julio',
        image: 'plaza-9-julio',
        alt: 'Plaza 9 de Julio de Salta',
        reviews: placeReviews['plaza-9-julio'],
        experience:
          'Dale una vuelta a la plaza bajo las recovas. En un mismo paseo podés observar las fachadas de la Catedral y el Cabildo y detenerte en los cafés que rodean el centro histórico.',
        tip: 'Si querés entrar a los museos o a la Catedral, consultá los horarios de visita de ese día.',
        name: 'Plaza 9 de Julio',
        description: 'Explorá el centro histórico alrededor de la plaza.',
      },
    ],
  },
  {
    id: 'iguazu',
    name: 'Puerto Iguazú',
    province: 'Misiones',
    wikidataId: 'Q55378',
    description:
      'Selva misionera, grandes saltos de agua y caminos junto al río.',
    image: 'iguazu',
    places: [
      {
        id: 'cataratas',
        image: 'cataratas',
        alt: 'Saltos de las Cataratas del Iguazú',
        reviews: placeReviews['cataratas'],
        experience:
          'Recorré las pasarelas del Parque Nacional Iguazú. El Circuito Superior ofrece vistas desde arriba de los saltos, mientras que el Inferior permite acercarse desde otros ángulos entre la vegetación.',
        tip: 'Consultá los circuitos habilitados antes de ir y protegé el teléfono de las salpicaduras.',
        name: 'Cataratas del Iguazú',
        description: 'Caminá por las pasarelas entre la selva y los saltos.',
      },
      {
        id: 'hito-tres-fronteras',
        image: 'hito-tres-fronteras',
        alt: 'Mirador del Hito Tres Fronteras',
        reviews: placeReviews['hito-tres-fronteras'],
        experience:
          'Desde el mirador observá la confluencia de los ríos Iguazú y Paraná. Buscá en las orillas opuestas los hitos de Brasil y Paraguay y recorré el paseo costero junto al monumento argentino.',
        tip: 'La última luz del día cambia el color de los ríos. Elegí un punto con vista despejada para sacar fotos.',
        name: 'Hito Tres Fronteras',
        description: 'Contemplá el encuentro de dos ríos y tres países.',
      },
    ],
  },
  {
    id: 'calafate',
    name: 'El Calafate',
    province: 'Santa Cruz',
    wikidataId: 'Q81561',
    description: 'Glaciares, humedales y estepa junto al lago Argentino.',
    image: 'calafate',
    places: [
      {
        id: 'perito-moreno',
        image: 'perito-moreno',
        alt: 'Vista del glaciar Perito Moreno',
        reviews: placeReviews['perito-moreno'],
        experience:
          'En el Parque Nacional Los Glaciares, recorré las pasarelas frente al glaciar. Los balcones a distintas alturas permiten apreciar el frente de hielo, sus grietas y la escala de las paredes sobre el lago.',
        tip: 'Elegí los balcones según el desnivel que quieras recorrer y organizá el traslado desde El Calafate.',
        name: 'Glaciar Perito Moreno',
        description: 'Observá el frente del glaciar desde las pasarelas.',
      },
      {
        id: 'laguna-nimez',
        image: 'laguna-nimez',
        alt: 'Humedal de la reserva Laguna Nimez',
        reviews: placeReviews['laguna-nimez'],
        experience:
          'Recorré el sendero de la reserva junto a las lagunas y detenete en los observatorios. Con paciencia podés distinguir aves acuáticas en los juncos y, según la época, flamencos.',
        tip: 'Llevá binoculares si tenés y mantenete en el sendero para observar las aves a distancia.',
        name: 'Laguna Nimez',
        description: 'Descubrí las aves del humedal en un paseo a pie.',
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
  bedrooms: number
  price: number
  popularity: number
  reviews: Review[]
  amenities: string[]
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
    bedrooms: 2,
    price: 98000,
    popularity: 86,
    reviews: stayReviews['refugio-arrayanes'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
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
    bedrooms: 1,
    price: 76000,
    popularity: 118,
    reviews: stayReviews['mirador-del-lago'],
    amenities: ['Wi-Fi', 'Cocina'],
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
    bedrooms: 1,
    price: 82000,
    popularity: 134,
    reviews: stayReviews['patio-de-cuyo'],
    amenities: ['Wi-Fi', 'Desayuno'],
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
    bedrooms: 3,
    price: 146000,
    popularity: 53,
    reviews: stayReviews['casa-del-vinedo'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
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
    bedrooms: 1,
    price: 105000,
    popularity: 92,
    reviews: stayReviews['hosteria-del-canal'],
    amenities: ['Wi-Fi', 'Desayuno', 'Estacionamiento'],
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
    bedrooms: 1,
    price: 121000,
    popularity: 71,
    reviews: stayReviews['suite-austral'],
    amenities: ['Wi-Fi', 'Desayuno'],
  },
  {
    id: 'bosque-bonito',
    destination: 'bariloche',
    name: 'Hostería Bosque Bonito',
    area: 'Playa Bonita',
    kind: 'Hostería',
    image: 'hosteria',
    capacity: 3,
    price: 94000,
    bedrooms: 1,
    room: 'Habitación triple',
    description:
      'Una base tranquila cerca de la costa oeste con desayuno antes de salir al lago.',
    popularity: 40,
    reviews: stayReviews['bosque-bonito'],
    amenities: ['Wi-Fi', 'Desayuno'],
  },
  {
    id: 'terraza-cuyana',
    destination: 'mendoza',
    name: 'Terraza Cuyana',
    area: 'Quinta Sección',
    kind: 'Departamento',
    image: 'departamento',
    capacity: 4,
    price: 91000,
    bedrooms: 2,
    room: 'Departamento familiar',
    description:
      'Departamento con cocina cerca de los paseos arbolados de la ciudad.',
    popularity: 43,
    reviews: stayReviews['terraza-cuyana'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
  },
  {
    id: 'cabana-andina',
    destination: 'ushuaia',
    name: 'Cabaña Andina',
    area: 'Valle de Andorra',
    kind: 'Cabaña',
    image: 'cabana',
    capacity: 5,
    price: 132000,
    bedrooms: 2,
    room: 'Cabaña de dos dormitorios',
    description:
      'Una cabaña con cocina y lugar para dejar el auto entre salidas al valle.',
    popularity: 46,
    reviews: stayReviews['cabana-andina'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
  },
  {
    id: 'casona-del-valle',
    destination: 'salta',
    name: 'Casona del Valle',
    area: 'Centro histórico',
    kind: 'Hostería',
    image: 'hosteria',
    capacity: 2,
    price: 79000,
    bedrooms: 1,
    room: 'Habitación doble',
    description:
      'Hostería con patio para descansar después de recorrer las recovas del centro.',
    popularity: 49,
    reviews: stayReviews['casona-del-valle'],
    amenities: ['Wi-Fi', 'Desayuno'],
  },
  {
    id: 'balcon-san-bernardo',
    destination: 'salta',
    name: 'Balcón San Bernardo',
    area: 'Portezuelo',
    kind: 'Departamento',
    image: 'departamento',
    capacity: 4,
    price: 87000,
    bedrooms: 2,
    room: 'Departamento familiar',
    description: 'Una opción con cocina propia para recorrer Salta en familia.',
    popularity: 52,
    reviews: stayReviews['balcon-san-bernardo'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
  },
  {
    id: 'posada-lapachos',
    destination: 'iguazu',
    name: 'Posada Los Lapachos',
    area: 'Puerto Iguazú',
    kind: 'Hostería',
    image: 'hosteria',
    capacity: 3,
    price: 89000,
    bedrooms: 1,
    room: 'Habitación triple',
    description:
      'Posada con desayuno y jardín para descansar al volver de las cataratas.',
    popularity: 55,
    reviews: stayReviews['posada-lapachos'],
    amenities: ['Wi-Fi', 'Desayuno'],
  },
  {
    id: 'casa-del-monte',
    destination: 'iguazu',
    name: 'Casa del Monte',
    area: 'Zona de quintas',
    kind: 'Casa',
    image: 'chalet',
    capacity: 6,
    price: 138000,
    bedrooms: 3,
    room: 'Casa completa',
    description:
      'Casa con cocina amplia y estacionamiento para grupos que recorren Misiones.',
    popularity: 58,
    reviews: stayReviews['casa-del-monte'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
  },
  {
    id: 'lago-austral',
    destination: 'calafate',
    name: 'Hotel Lago Austral',
    area: 'Centro de El Calafate',
    kind: 'Hotel',
    image: 'hotel',
    capacity: 2,
    price: 115000,
    bedrooms: 1,
    room: 'Habitación doble',
    description:
      'Hotel céntrico con desayuno para quienes salen temprano hacia los glaciares.',
    popularity: 61,
    reviews: stayReviews['lago-austral'],
    amenities: ['Wi-Fi', 'Desayuno'],
  },
  {
    id: 'cabana-estepa',
    destination: 'calafate',
    name: 'Cabaña de la Estepa',
    area: 'Bahía Redonda',
    kind: 'Cabaña',
    image: 'cabana',
    capacity: 4,
    price: 128000,
    bedrooms: 2,
    room: 'Cabaña familiar',
    description: 'Cabaña equipada para pasar varios días cerca de la bahía.',
    popularity: 64,
    reviews: stayReviews['cabana-estepa'],
    amenities: ['Wi-Fi', 'Cocina', 'Estacionamiento'],
  },
]

export const destinationFor = (id: string) =>
  destinations.find((item) => item.id === id)!
export const photo = (name: string) => '/fotos/' + name + '.webp'
export const bedroomLabel = (count: number) =>
  count === 1 ? '1 habitación' : count + ' habitaciones'

export const bedroomChoices = Array.from(
  { length: Math.max(...stays.map((stay) => stay.bedrooms)) },
  (_, index) => ({ value: String(index + 1), label: bedroomLabel(index + 1) + ' o más' }),
)

export const money = (value: number) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value)
