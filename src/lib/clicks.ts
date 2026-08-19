import { getDb } from "./mongodb";

const COLLECTION = "linkClicks";

export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const db = await getDb();
    const docs = await db
      .collection<{ linkId: string; count: number }>(COLLECTION)
      .find({})
      .toArray();

    return Object.fromEntries(docs.map((doc) => [doc.linkId, doc.count]));
  } catch {
    // MongoDB 미설정(로컬 개발 등) 시에도 페이지가 정상 동작하도록 폴백
    return {};
  }
}

export async function incrementClickCount(linkId: string): Promise<number> {
  const db = await getDb();
  const result = await db
    .collection<{ linkId: string; count: number }>(COLLECTION)
    .findOneAndUpdate(
      { linkId },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" }
    );

  return result?.count ?? 1;
}
