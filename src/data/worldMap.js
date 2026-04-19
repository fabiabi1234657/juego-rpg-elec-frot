export const worldMap = [
  {
    id: 'entrada',
    nombre: 'Entrada de la Cueva',
    descripcion:
      'Un arco de piedra antiguo cubierto de musgo. El aire es frio y huele a tierra mojada.',
    direcciones: { norte: 'pasillo', sur: null, este: null, oeste: null },
  },
  {
    id: 'pasillo',
    nombre: 'Pasillo de las Sombras',
    descripcion:
      'Antorchas inestables iluminan puertas a ambos lados. Tus pasos retumban en la roca.',
    direcciones: {
      norte: 'trono',
      sur: 'entrada',
      este: 'biblioteca',
      oeste: 'celda',
    },
  },
  {
    id: 'biblioteca',
    nombre: 'Gran Biblioteca',
    descripcion:
      'Estantes infinitos de pergaminos y grimorios polvorientos guardan secretos olvidados.',
    direcciones: { norte: null, sur: null, este: null, oeste: 'pasillo' },
  },
  {
    id: 'celda',
    nombre: 'Celda Olvidada',
    descripcion:
      'Hierro oxidado, humedad y marcas de unas antiguas cadenas en la pared.',
    direcciones: { norte: null, sur: null, este: 'pasillo', oeste: null },
  },
  {
    id: 'trono',
    nombre: 'Salon del Trono',
    descripcion:
      'Una camara imponente donde un trono de hueso domina la sala en silencio.',
    direcciones: { norte: null, sur: 'pasillo', este: null, oeste: null },
  },
]

export const mapById = Object.fromEntries(worldMap.map((room) => [room.id, room]))
