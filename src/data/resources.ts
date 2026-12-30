import type { ServiceKey } from './services';

interface Guide {
  id: string;
  title: string;
  example: string;
  tasks: { title: string; detail: string }[];
}

// Guías prácticas a partir de los materiales de cada servicio en /contenido.
export const guides = {
  impulso: {
    id: 'web',
    title: 'Prepara tu web',
    example: 'Si el taller quiere llenar sus cursos, la portada necesita fechas, fotos de las clases y una forma de reservar plaza.',
    tasks: [
      { title: 'Explica qué haces en una frase', detail: 'Di qué ofreces, para quién y en qué zona trabajas. Prueba a leerlo en voz alta.' },
      { title: 'Elige la acción principal', detail: 'Decide si quieres que te llamen, reserven una cita o pidan presupuesto.' },
      { title: 'Ordena tus servicios', detail: 'Anota qué incluye cada uno y las preguntas que suelen hacerte antes de contratar.' },
      { title: 'Reúne imágenes propias', detail: 'Elige fotos del equipo, del local y de trabajos que tengas permiso para mostrar.' },
      { title: 'Prueba el contacto desde el móvil', detail: 'Comprueba el teléfono, abre WhatsApp y verifica que recibes los mensajes del formulario.' },
    ],
  },
  escala: {
    id: 'tienda',
    title: 'Abre tu tienda online',
    example: 'Antes de vender la taza Ondas, el taller comprueba que al elegir el acabado azul también cambian la foto y las unidades disponibles.',
    tasks: [
      { title: 'Elige el primer catálogo', detail: 'Agrupa los productos por categorías y apunta qué colores, tallas o modelos vas a vender.' },
      { title: 'Completa una ficha de producto', detail: 'Reúne fotos, medidas, materiales y precio. Úsala como modelo para las demás fichas.' },
      { title: 'Revisa las existencias', detail: 'Cuenta las unidades de cada variante y decide qué ocurrirá cuando se agoten.' },
      { title: 'Define pagos, envíos y devoluciones', detail: 'Aclara cómo se paga, cuánto cuesta el envío, cuándo llega el pedido y cómo devolverlo.' },
      { title: 'Haz un pedido de prueba', detail: 'Recorre la compra desde el móvil en modo de prueba. Revisa el total, el correo de confirmación y el stock.' },
    ],
  },
  pulso: {
    id: 'redes',
    title: 'Organiza tus redes',
    example: 'Con una sola sesión de fotos, el taller prepara un carrusel de la colección, una encuesta sobre colores y un vídeo del proceso.',
    tasks: [
      { title: 'Elige un objetivo para este mes', detail: 'Piensa si quieres presentar un producto, resolver dudas o recibir reservas.' },
      { title: 'Anota las fechas importantes', detail: 'Marca las novedades, los eventos y las promociones que ya tienen condiciones confirmadas.' },
      { title: 'Convierte preguntas en ideas', detail: 'Apunta tres dudas reales de tus clientes y dedica una publicación a responder cada una.' },
      { title: 'Prepara las fotos y los vídeos', detail: 'Asigna una imagen o un vídeo a cada idea y comprueba que puedes publicar ese material.' },
      { title: 'Cierra el calendario', detail: 'Fija el canal, el formato y la fecha de cada publicación. Decide quién revisa y aprueba el contenido.' },
    ],
  },
  territorio: {
    id: 'google',
    title: 'Revisa tu ficha de Google',
    example: 'El taller compara el horario de Google con el de la puerta y añade una foto de la fachada para que sea fácil reconocer la entrada.',
    tasks: [
      { title: 'Comprueba quién gestiona la ficha', detail: 'Confirma que tu empresa conserva la propiedad del perfil y revisa quién tiene acceso.' },
      { title: 'Contrasta los datos de contacto', detail: 'Compara el nombre, la dirección y el teléfono de la ficha con los de tu web.' },
      { title: 'Revisa horarios y ubicación', detail: 'Comprueba los festivos y sigue la ruta en el mapa hasta la entrada de tu local.' },
      { title: 'Actualiza fotos y servicios', detail: 'Retira la información que ya no sea válida y elige imágenes actuales del negocio.' },
      { title: 'Lee las últimas reseñas', detail: 'Localiza las que están sin responder y decide quién atenderá las consultas e incidencias.' },
    ],
  },
  escena: {
    id: 'video',
    title: 'Planifica tu vídeo',
    example: 'El vídeo abre con la taza terminada, muestra cómo se pinta la onda azul y acaba invitando a ver los demás colores.',
    tasks: [
      { title: 'Elige un solo mensaje', detail: 'Define qué debe recordar quien vea el vídeo y dónde vas a publicarlo.' },
      { title: 'Prepara el primer plano', detail: 'Elige una pregunta, un detalle o una escena que muestre desde el inicio de qué trata el vídeo.' },
      { title: 'Escribe una demostración', detail: 'Anota qué vas a enseñar en cada plano y qué dirás mientras se ve el producto en uso.' },
      { title: 'Reúne el material', detail: 'Decide quién aparece, qué objetos hacen falta y qué permisos de imagen necesitas.' },
      { title: 'Ensaya el cierre', detail: 'Termina con una acción concreta, como ver el catálogo, pedir una cita o consultar la oferta.' },
    ],
  },
} satisfies Record<ServiceKey, Guide>;
