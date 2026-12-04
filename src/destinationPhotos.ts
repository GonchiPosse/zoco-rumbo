import { destinations, type Destination } from './catalog'

type Photo = { image: string; detail: string }
export type DestinationPhoto = Photo & { location: string; to: string }

const coverLabels: Record<string, string> = {
  bariloche: 'Vista panorámica de Bariloche',
  mendoza: 'Viñedos de Mendoza',
  ushuaia: 'Puerto de Ushuaia desde el canal Beagle',
  salta: 'Catedral Basílica de Salta',
  iguazu: 'Avenida Victoria Aguirre',
  calafate: 'Lago Argentino desde El Calafate',
}

const homeHighlights: Record<string, Photo> = {
  bariloche: { image: 'portada-bariloche', detail: 'Llao Llao desde Puerto Pañuelo' },
  iguazu: { image: 'cataratas', detail: 'Cataratas del Iguazú' },
  calafate: { image: 'perito-moreno', detail: 'Glaciar Perito Moreno' },
}

function cover(dest: Destination): Photo {
  return { image: dest.image, detail: coverLabels[dest.id] ?? dest.name }
}

export const homePhotos = destinations.map((dest) => ({
  ...(homeHighlights[dest.id] ?? cover(dest)),
  location: dest.name,
  to: '/guia/' + dest.id,
}))
