import { levels } from '@/lib/german-data'

/** Server only: the few facts the level cards need, not the lesson texts. */
export const levelCards = () =>
  levels.map((l) => ({ id: l.id, title: l.title, description: l.description, emoji: l.emoji, iconName: l.iconName, total: l.lessons.length }))
export type LevelCard = ReturnType<typeof levelCards>[number]
