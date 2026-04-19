import worldMapData from './worldMap.json'

export const worldMap = worldMapData

export const mapById = Object.fromEntries(worldMap.map((room) => [room.id, room]))
