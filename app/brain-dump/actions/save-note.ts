'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function saveNote(prevState: any, formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const tags = (formData.get('tags') as string)?.split(',').map(t => t.trim());
    
    await db.note.create({
      data: {
        title,
        content,
        tags,
        userId: 'current-user-id' // Replace with actual auth later
      }
    });
    
    revalidatePath('/brain-dump');
    return { message: 'Note saved successfully!' };
  } catch (error) {
    return { message: 'Failed to save note' };
  }
}