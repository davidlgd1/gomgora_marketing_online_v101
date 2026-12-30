// Original study pieces for the fictional workshop. These are not products for sale.
export const finishes = [
  { id: 'azul', name: 'Azul', pattern: 'Ondas', color: '#283eb4' },
  { id: 'coral', name: 'Coral', pattern: 'Rayas', color: '#c83e25' },
  { id: 'bosque', name: 'Bosque', pattern: 'Ondas', color: '#23644f' },
];

export const workshopPhotos = {
  'taza-azul': 'Taza con ondas azules',
  'taza-bosque': 'Taza con ondas verdes',
  'taza-coral': 'Taza de rayas coral',
  coleccion: 'Las tres tazas de la colección al sol',
  fachada: 'Entrada del taller con una puerta azul junto a un olivo',
  interior: 'Pinceles y vajillas en las estanterías del taller',
  pincel: 'Una mano pinta una onda azul sobre una taza',
  artesana: 'Una artesana sostiene una taza recién pintada',
};

type Photo = keyof typeof workshopPhotos;
type Post = { day: number; copy: string } & (
  | { format: 'Foto'; photos: [Photo] }
  | { format: 'Carrusel'; photos: [Photo, Photo, ...Photo[]] }
  | { format: 'Historia'; photos: [Photo]; options: [string, string] }
);

export const month: Post[] = [
  { day: 1, format: 'Foto', photos: ['coleccion'], copy: 'Tres tazas, tres maneras de empezar el día. ¿Cuál llevarías a tu mesa?' },
  { day: 3, format: 'Carrusel', photos: ['interior', 'pincel', 'taza-azul'], copy: 'Del primer trazo al último sorbo. Así nacen las ondas azules.' },
  { day: 5, format: 'Historia', photos: ['taza-coral'], copy: '¿Qué pintamos mañana?', options: ['Rayas', 'Ondas'] },
  { day: 8, format: 'Carrusel', photos: ['fachada', 'interior', 'artesana'], copy: '¿Qué hay tras la puerta azul? Entra a conocer el taller.' },
  { day: 10, format: 'Foto', photos: ['pincel'], copy: 'Cada onda se pinta a mano. Si miras de cerca, verás que ninguna es igual.' },
  { day: 12, format: 'Historia', photos: ['taza-bosque'], copy: '¿Qué te sirvo?', options: ['Café', 'Té'] },
  { day: 15, format: 'Foto', photos: ['artesana'], copy: 'Mi momento favorito. La primera vez que veo el color al salir del horno.' },
  { day: 17, format: 'Historia', photos: ['coleccion'], copy: '¿Cómo pones la mesa?', options: ['A juego', 'Mezclo'] },
  { day: 19, format: 'Carrusel', photos: ['taza-coral', 'taza-bosque', 'taza-azul'], copy: 'Coral, bosque o azul. Descubre los colores de la colección.' },
  { day: 22, format: 'Historia', photos: ['taza-azul'], copy: '¿Cuándo haces una pausa?', options: ['Mañana', 'Tarde'] },
  { day: 24, format: 'Carrusel', photos: ['artesana', 'pincel', 'taza-coral'], copy: 'Una tarde entre pinceles, barro y café. Te enseñamos en qué estamos trabajando.' },
  { day: 26, format: 'Foto', photos: ['fachada'], copy: 'Si vienes a recoger tu taza, busca el olivo junto a la puerta azul.' },
];
