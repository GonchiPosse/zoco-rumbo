export type Review = { author: string; score: number; text: string }

const ratingFormat = new Intl.NumberFormat('es-AR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export function reviewAverage(reviews: readonly Review[]) {
  if (reviews.length === 0) return 0
  const total = reviews.reduce((sum, review) => sum + review.score, 0)
  return Math.round(total * 10 / reviews.length) / 10
}

export const formatRating = (score: number) => ratingFormat.format(score)

// Opiniones de ejemplo para el catálogo simulado.
export const stayReviews = {
  'refugio-arrayanes': [
    { author: 'Lucía M.', score: 9.6, text: 'La cocina tenía todo para preparar la cena después de las excursiones.' },
    { author: 'Martín R.', score: 9.1, text: 'Dormimos bien y el entorno era tranquilo. Llevar el auto nos hizo más fáciles los traslados.' },
    { author: 'Abril F.', score: 9.5, text: 'La cabaña tenía espacio para guardar el equipo de los cuatro.' },
  ],
  'mirador-del-lago': [
    { author: 'Julián V.', score: 9.2, text: 'Pudimos movernos a pie por el centro durante toda la estadía.' },
    { author: 'Sofía C.', score: 8.5, text: 'La cocina nos sirvió para desayunar temprano. Se escuchaba algo de movimiento en la calle.' },
    { author: 'Ramiro P.', score: 9.0, text: 'Nos gustó la luz del departamento y estar cerca de la costanera.' },
  ],
  'patio-de-cuyo': [
    { author: 'Julia S.', score: 9.3, text: 'El desayuno temprano nos dejó aprovechar los paseos del día.' },
    { author: 'Bruno A.', score: 8.8, text: 'El patio fue una buena pausa a la tarde. La habitación resultó más compacta de lo que pensábamos.' },
    { author: 'Camila T.', score: 9.2, text: 'Hicimos casi todo a pie y cenamos cerca del hotel.' },
  ],
  'casa-del-vinedo': [
    { author: 'Nicolás D.', score: 9.9, text: 'El espacio común fue ideal para compartir las comidas en familia.' },
    { author: 'Valeria M.', score: 9.2, text: 'Los dormitorios separados nos dieron privacidad. Para movernos usamos auto todos los días.' },
    { author: 'Agustín L.', score: 9.7, text: 'La cocina y el estacionamiento nos simplificaron la visita a las bodegas.' },
  ],
  'hosteria-del-canal': [
    { author: 'Paula B.', score: 9.4, text: 'Volver a una habitación cálida después del paseo fue un placer.' },
    { author: 'Federico G.', score: 8.9, text: 'El desayuno estuvo bien. Con tres valijas tuvimos que organizarnos para dejar espacio.' },
    { author: 'Emilia N.', score: 9.3, text: 'Nos resultó cómoda para salir a caminar por la costa al atardecer.' },
  ],
  'suite-austral': [
    { author: 'Tomás H.', score: 9.8, text: 'La ubicación nos permitió caminar hasta el puerto con tranquilidad.' },
    { author: 'Malena R.', score: 9.1, text: 'Dormimos bien y salimos temprano después de desayunar. Nos habría gustado una mesa un poco más grande.' },
    { author: 'Ignacio F.', score: 9.6, text: 'La suite fue una buena base para recorrer el centro a pie.' },
  ],
  'bosque-bonito': [
    { author: 'Florencia C.', score: 9.2, text: 'El desayuno nos vino muy bien antes de salir a caminar.' },
    { author: 'Andrés P.', score: 8.7, text: 'La zona era tranquila. Para ir al centro preferimos usar el auto.' },
    { author: 'Clara V.', score: 9.1, text: 'Pasamos la tarde cerca de la playa y volvimos caminando a la hostería.' },
  ],
  'terraza-cuyana': [
    { author: 'Matías S.', score: 9.4, text: 'Nos gustó poder cocinar y visitar el parque a pie.' },
    { author: 'Olivia T.', score: 8.7, text: 'Los dos dormitorios fueron útiles para viajar con chicos. El espacio común se sentía justo con todo el equipaje.' },
    { author: 'Leandro G.', score: 9.2, text: 'Dejar el auto en el alojamiento nos permitió recorrer el barrio caminando.' },
  ],
  'cabana-andina': [
    { author: 'Micaela A.', score: 9.4, text: 'Tuvimos espacio para los abrigos y el equipaje de todos.' },
    { author: 'Santiago N.', score: 8.9, text: 'La cocina nos sirvió para preparar viandas. Nos organizamos con auto para las salidas largas.' },
    { author: 'Daniela L.', score: 9.3, text: 'Nos gustó descansar en un lugar tranquilo después de caminar por el valle.' },
  ],
  'casona-del-valle': [
    { author: 'Gonzalo B.', score: 9.3, text: 'Aprovechamos el patio al volver de la plaza.' },
    { author: 'Josefina D.', score: 8.6, text: 'La ubicación nos resultó práctica. La habitación era sencilla, con poco lugar para las valijas.' },
    { author: 'Sebastián M.', score: 9.1, text: 'Tomamos el desayuno antes de salir a recorrer el centro histórico.' },
  ],
  'balcon-san-bernardo': [
    { author: 'Mariana F.', score: 9.3, text: 'La cocina fue práctica para organizar nuestra estadía.' },
    { author: 'Lucía M.', score: 8.8, text: 'Nos sirvió tener estacionamiento. Para algunos paseos preferimos caminar y para otros ir en auto.' },
    { author: 'Martín R.', score: 9.2, text: 'Tener dos dormitorios hizo más cómodo el viaje en familia.' },
  ],
  'posada-lapachos': [
    { author: 'Abril F.', score: 9.5, text: 'Pudimos desayunar antes de ir al parque.' },
    { author: 'Julián V.', score: 8.8, text: 'El jardín fue agradable para descansar. La habitación triple quedó algo justa con el equipaje.' },
    { author: 'Sofía C.', score: 9.3, text: 'Volver de las cataratas y sentarnos afuera fue uno de los momentos tranquilos del viaje.' },
  ],
  'casa-del-monte': [
    { author: 'Ramiro P.', score: 9.2, text: 'Compartimos la cena cómodamente entre seis.' },
    { author: 'Julia S.', score: 8.7, text: 'Los dormitorios estuvieron bien distribuidos. Nos movimos en auto para hacer las compras.' },
    { author: 'Bruno A.', score: 9.1, text: 'Tener cocina nos ayudó a preparar el almuerzo antes de cada paseo.' },
  ],
  'lago-austral': [
    { author: 'Camila T.', score: 9.4, text: 'Tuvimos restaurantes cerca y una habitación tranquila.' },
    { author: 'Nicolás D.', score: 8.7, text: 'Nos resultó cómodo desayunar antes de salir. La habitación cumplió bien para una estadía corta.' },
    { author: 'Valeria M.', score: 9.2, text: 'Desde el hotel pudimos caminar al centro después de volver del glaciar.' },
  ],
  'cabana-estepa': [
    { author: 'Agustín L.', score: 9.4, text: 'El estacionamiento fue útil para nuestras excursiones.' },
    { author: 'Paula B.', score: 8.9, text: 'La cocina tenía lo necesario. Para el centro nos resultó más cómodo movernos en auto.' },
    { author: 'Federico G.', score: 9.3, text: 'Nos gustó tener dos dormitorios y poder preparar comida al volver de la bahía.' },
  ],
} satisfies Record<string, Review[]>

export const placeReviews = {
  'campanario': [
    { author: 'Agustín L.', score: 9.7, text: 'Desde el mirador distinguimos varios lagos a la vez. Nos quedamos un buen rato mirando.' },
    { author: 'Paula B.', score: 9.2, text: 'Subimos a pie y los tramos más empinados se sintieron. Las vistas hicieron que valiera la pena.' },
    { author: 'Federico G.', score: 9.6, text: 'Recorrer más de un balcón nos dio encuadres distintos de las montañas.' },
  ],
  'nahuel-huapi': [
    { author: 'Emilia N.', score: 9.6, text: 'Caminamos por la costa y paramos en una playa de piedras para mirar el agua.' },
    { author: 'Tomás H.', score: 8.9, text: 'El viento se sentía mucho junto al lago. Nos ayudó llevar una campera liviana.' },
    { author: 'Malena R.', score: 9.4, text: 'La última luz cambió el color del agua durante el paseo.' },
  ],
  'san-martin': [
    { author: 'Ignacio F.', score: 9.4, text: 'Hicimos el paseo a pie desde los portones hasta el lago.' },
    { author: 'Florencia C.', score: 8.9, text: 'El parque es grande y elegimos recorrer solo una parte. Disfrutamos especialmente la sombra de las arboledas.' },
    { author: 'Andrés P.', score: 9.3, text: 'Nos sentamos junto al agua y seguimos después por los senderos del parque.' },
  ],
  'maipu': [
    { author: 'Clara V.', score: 9.7, text: 'Combinar el paseo por los viñedos con la visita a la bodega nos dio un buen panorama.' },
    { author: 'Matías S.', score: 9.0, text: 'Organizamos un traslado entre bodegas. A pie nos habría llevado más tiempo del que teníamos.' },
    { author: 'Olivia T.', score: 9.5, text: 'Pudimos hacer preguntas durante la visita y comparar lo que probamos en la degustación.' },
  ],
  'beagle': [
    { author: 'Leandro G.', score: 9.7, text: 'Ver Ushuaia y las montañas desde el agua fue lo que más disfrutamos.' },
    { author: 'Micaela A.', score: 9.2, text: 'Hacía viento en cubierta y alternamos entre salir a mirar y sentarnos adentro.' },
    { author: 'Santiago N.', score: 9.6, text: 'Nos acercamos a los islotes y pudimos observar aves desde el barco.' },
  ],
  'parque-fueguino': [
    { author: 'Daniela L.', score: 9.9, text: 'En Bahía Lapataia nos gustó el contraste entre el bosque y el agua.' },
    { author: 'Gonzalo B.', score: 9.2, text: 'Los senderos que elegimos eran cortos. Agradecimos llevar calzado para los tramos húmedos.' },
    { author: 'Josefina D.', score: 9.7, text: 'Nos tomamos un rato en las pasarelas para disfrutar las vistas sin apuro.' },
  ],
  'cerro-san-bernardo': [
    { author: 'Sebastián M.', score: 9.6, text: 'Desde arriba pudimos reconocer la plaza y varias calles que habíamos recorrido.' },
    { author: 'Mariana F.', score: 9.1, text: 'Las escalinatas cansaron, pero hicimos paradas y llegamos con tiempo para mirar el valle.' },
    { author: 'Lucía M.', score: 9.5, text: 'La vista al atardecer fue una de mis partes favoritas de Salta.' },
  ],
  'plaza-9-julio': [
    { author: 'Martín R.', score: 9.5, text: 'Dimos la vuelta a la plaza mirando el Cabildo y la Catedral.' },
    { author: 'Abril F.', score: 8.8, text: 'Había bastante movimiento. Nos gustó parar bajo las recovas y seguir luego a pie.' },
    { author: 'Julián V.', score: 9.3, text: 'La plaza fue un buen punto de partida para recorrer el centro histórico.' },
  ],
  'cataratas': [
    { author: 'Sofía C.', score: 10.0, text: 'El circuito superior nos dejó ver varios saltos juntos. El ruido del agua impresiona.' },
    { author: 'Ramiro P.', score: 9.5, text: 'Terminamos con la ropa salpicada. Llevar una bolsa para el teléfono nos resultó práctico.' },
    { author: 'Julia S.', score: 9.9, text: 'Hicimos pausas entre pasarelas para mirar cómo cambiaba la vista de los saltos.' },
  ],
  'hito-tres-fronteras': [
    { author: 'Bruno A.', score: 9.3, text: 'Nos gustó ver cómo se juntan los ríos y buscar los hitos de las otras orillas.' },
    { author: 'Camila T.', score: 8.6, text: 'Es un paseo más corto que el de las cataratas. La vista desde el mirador fue lo mejor.' },
    { author: 'Nicolás D.', score: 9.1, text: 'Fuimos al final del día y nos quedamos mirando el cambio de luz sobre el río.' },
  ],
  'perito-moreno': [
    { author: 'Valeria M.', score: 10.0, text: 'Desde las pasarelas se entiende la altura del frente de hielo.' },
    { author: 'Agustín L.', score: 9.5, text: 'Algunos tramos de escaleras llevaron más tiempo del previsto. Los balcones fueron una buena pausa.' },
    { author: 'Paula B.', score: 9.9, text: 'Las grietas y los tonos azules se veían distintos desde cada mirador.' },
  ],
  'laguna-nimez': [
    { author: 'Federico G.', score: 9.4, text: 'Con binoculares vimos aves que desde el sendero pasaban desapercibidas.' },
    { author: 'Emilia N.', score: 8.7, text: 'El viento nos acompañó casi todo el recorrido. Vale la pena ir con abrigo.' },
    { author: 'Tomás H.', score: 9.2, text: 'Nos quedamos un rato en un observatorio y después seguimos junto a la laguna.' },
  ],
} satisfies Record<string, Review[]>
