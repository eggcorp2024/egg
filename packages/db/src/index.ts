import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export const db = drizzle(pool, { schema });
export * from "./schema";

export type ActionState = { success: boolean; message: string }

export function handleDbError(err: unknown): ActionState {
  const code = (err as { code?: string })?.code
  if (code === '23505') return { success: false, message: '이미 등록된 이메일입니다.' }
  return { success: false, message: '오류가 발생했습니다. 다시 시도해주세요.' }
}
