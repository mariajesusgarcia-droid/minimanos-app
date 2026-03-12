import { Craft } from './types';

export const CRAFTS: Craft[] = [
  {
    id: '1',
    title: 'Animales de Cartón',
    description: 'Crea divertidos animales usando rollos de papel higiénico y pintura.',
    longDescription: '¡No tires esos rollos de papel! Conviértelos en divertidos animales. Es una forma fantástica de enseñar a los niños sobre el reciclaje mientras dan rienda suelta a su imaginación. Pueden crear una selva entera, desde elefantes hasta jirafas, usando solo cartón y colores vibrantes.',
    age: '3-5',
    material: 'Reciclados',
    materialsList: ['Rollos de papel higiénico', 'Pinturas acrílicas', 'Pinceles', 'Ojos móviles', 'Pegamento', 'Tijeras escolares'],
    instructions: [
      'Limpia bien los rollos de papel quitando cualquier resto.',
      'Pinta el rollo del color base de tu animal elegido.',
      'Deja secar durante unos 15 minutos.',
      'Corta las orejas o extremidades en cartón sobrante si es necesario.',
      'Pega los ojos móviles y decora con detalles finales.'
    ],
    type: 'Juego',
    time: '30 min',
    imageUrl: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
  {
    id: '2',
    title: 'Pintura con Dedos',
    description: 'Exploración sensorial con pinturas caseras seguras para los más pequeños.',
    longDescription: 'La pintura con dedos es una de las primeras y más importantes experiencias artísticas para los bebés. Desarrolla la motricidad fina, la coordinación ojo-mano y permite una exploración sensorial sin límites. En este taller aprenderás a hacer tu propia pintura comestible y segura para que los niños puedan jugar sin preocupaciones.',
    age: '0-2',
    material: 'Pintura',
    materialsList: ['Harina de maíz', 'Agua', 'Colorante alimentario', 'Papel grande o cartulina', 'Botes para mezclar'],
    instructions: [
      'Mezcla la harina de maíz con agua hasta obtener una pasta suave.',
      'Divide la mezcla en diferentes botes.',
      'Añade unas gotas de colorante alimentario en cada bote.',
      'Coloca un papel grande en el suelo o mesa.',
      '¡Deja que el niño use sus dedos y manos para crear!'
    ],
    type: 'Sensorial',
    time: '15 min',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
  {
    id: '3',
    title: 'Corona de Hojas',
    description: 'Recoge hojas en el parque y crea una corona mágica de la naturaleza.',
    longDescription: 'Convierte un paseo por el parque en una aventura de recolección. Esta actividad fomenta el amor por la naturaleza y la observación de los cambios de estación. Los niños aprenderán a identificar diferentes tipos de hojas según su forma y color antes de convertirlas en una hermosa corona de rey o reina del bosque.',
    age: '6+',
    material: 'Naturaleza',
    materialsList: ['Hojas secas de diferentes colores', 'Cartulina', 'Grapadora o pegamento fuerte', 'Cinta adhesiva', 'Purpurina (opcional)'],
    instructions: [
      'Sal de excursión y recoge al menos 20 hojas bonitas.',
      'Limpia el polvo de las hojas con un paño seco.',
      'Corta una tira de cartulina que se ajuste a la cabeza.',
      'Pega o grapa las hojas sobre la cartulina solapándolas.',
      'Añade detalles de purpurina si quieres un toque mágico.'
    ],
    type: 'Decoración',
    time: '45 min',
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
  {
    id: '4',
    title: 'Aviones de Papel Pro',
    description: 'Aprende técnicas de origami para hacer los aviones que vuelan más lejos.',
    longDescription: '¿Quieres que tus aviones de papel crucen toda la habitación? Aquí no solo doblamos papel, aprendemos aerodinámica básica. Descubre los secretos de los pliegues simétricos y cómo pequeños ajustes en las alas pueden cambiar completamente la trayectoria del vuelo. ¡Prepárate para el despegue!',
    age: '6+',
    material: 'Papel',
    materialsList: ['Papel DIN A4', 'Rotuladores para decorar', 'Regla para pliegues precisos', 'Chinchetas pequeñas (para equilibrio externo)'],
    instructions: [
      'Dobla el papel por la mitad a lo largo y vuelve a abrirlo.',
      'Dobla las esquinas superiores hacia la línea central.',
      'Vuelve a doblar los bordes hacia el centro para estilizar la punta.',
      'Dobla el avión por la mitad hacia fuera.',
      'Crea las alas doblando hacia abajo unos 2 cm de cada lado.'
    ],
    type: 'Juego',
    time: '20 min',
    imageUrl: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
  {
    id: '5',
    title: 'Botella Sensorial',
    description: 'Una botella llena de purpurina y objetos mágicos para calmar y observar.',
    longDescription: 'Las botellas sensoriales, también conocidas como "botellas de la calma", son herramientas visuales fascinantes. Al agitarlas, el movimiento lento de la purpurina ayuda a los niños a regular sus emociones y concentrarse. Es una manualidad hipnótica que encanta tanto a pequeños como a mayores.',
    age: '0-2',
    material: 'Reciclados',
    materialsList: ['Botella de plástico transparente', 'Agua tibia', 'Glicerina o jabón líquido transparente', 'Purpurina', 'Figuras pequeñas de plástico'],
    instructions: [
      'Llena la botella hasta 3/4 partes con agua tibia.',
      'Añade un chorro generoso de glicerina (ralentiza el movimiento).',
      'Echa la purpurina y las figuras pequeñas.',
      'Rellena el resto con agua y cierra muy fuerte.',
      'Sellado extra: pon pegamento en la rosca del tapón antes de cerrar.'
    ],
    type: 'Sensorial',
    time: '10 min',
    imageUrl: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
  {
    id: '6',
    title: 'Tarjetas de Regalo',
    description: 'Usa flores secas y papel reciclado para crear tarjetas únicas.',
    longDescription: 'No hay nada más especial que una tarjeta hecha a mano. En este proyecto utilizamos elementos botánicos para darles un toque orgánico y elegante. Es una actividad perfecta para regalar en cumpleaños o días especiales, enseñando a los niños el valor de los detalles personalizados y el respeto por el medio ambiente.',
    age: '3-5',
    material: 'Naturaleza',
    materialsList: ['Cartulinas recicladas', 'Flores o pétalos secos', 'Cola blanca', 'Cuerda de yute', 'Rotuladores dorados'],
    instructions: [
      'Dobla la cartulina por la mitad para formar la base de la tarjeta.',
      'Diseña la composición de flores sobre la portada.',
      'Aplica puntos pequeños de cola blanca y pega las flores con cuidado.',
      'Escribe un mensaje bonito en el interior con el rotulador dorado.',
      'Ata un lazo con la cuerda de yute para terminar el diseño.'
    ],
    type: 'Regalo',
    time: '40 min',
    imageUrl: 'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
];
