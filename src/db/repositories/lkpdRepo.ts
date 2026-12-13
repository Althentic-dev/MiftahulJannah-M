import {
  db,
  type Lkpd1Submission,
  type Lkpd2Submission,
  type Lkpd3Poster,
} from '@/db/database';

export async function getLkpd1(profileId: string): Promise<Lkpd1Submission | undefined> {
  return db.lkpd1Submissions.where('profileId').equals(profileId).first();
}

export async function saveLkpd1(submission: Lkpd1Submission): Promise<void> {
  await db.lkpd1Submissions.put(submission);
}

export async function getLkpd2(profileId: string): Promise<Lkpd2Submission | undefined> {
  return db.lkpd2Submissions.where('profileId').equals(profileId).first();
}

export async function saveLkpd2(submission: Lkpd2Submission): Promise<void> {
  await db.lkpd2Submissions.put(submission);
}

export async function getLkpd3(profileId: string): Promise<Lkpd3Poster | undefined> {
  return db.lkpd3Posters.where('profileId').equals(profileId).first();
}

export async function saveLkpd3(poster: Lkpd3Poster): Promise<void> {
  await db.lkpd3Posters.put(poster);
}
