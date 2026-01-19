import { db } from '@/lib/db';

export async function getNotes() {
  try {
    const notes = await db.note.findMany({
      where: {
        userId: 'current-user-id' // Replace with actual auth later
      },
      orderBy: {
        updatedAt: 'desc'
      }
    });
    return notes;
  } catch (error) {
    return [];
  }
}