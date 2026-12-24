import { NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const sql = getSql();
  const rows = await sql`
    SELECT
      u.id, u.email, u.name, u.role, u.is_active, u.created_at, u.last_login_at,
      i.label AS invitation_label,
      p.updated_at AS progress_updated_at,
      CASE WHEN jsonb_typeof(p.data->'completedChapters') = 'array'
           THEN jsonb_array_length(p.data->'completedChapters') ELSE 0 END AS chapters_done,
      CASE WHEN jsonb_typeof(p.data->'qcmHistory') = 'object'
           THEN (SELECT count(*)::int FROM jsonb_object_keys(p.data->'qcmHistory')) ELSE 0 END AS qcm_attempted,
      CASE WHEN jsonb_typeof(p.data->'qcmHistory') = 'object'
           THEN (SELECT count(*)::int FROM jsonb_each(p.data->'qcmHistory') e WHERE (e.value->>'lastCorrect')::boolean IS TRUE)
           ELSE 0 END AS qcm_correct,
      CASE WHEN jsonb_typeof(p.data->'mockExams') = 'array'
           THEN jsonb_array_length(p.data->'mockExams') ELSE 0 END AS exams_count,
      CASE WHEN jsonb_typeof(p.data->'mockExams') = 'array'
           THEN (p.data->'mockExams'->0->>'gradeOn20')::numeric ELSE NULL END AS last_grade,
      CASE WHEN jsonb_typeof(p.data->'errors') = 'array'
           THEN (SELECT count(*)::int FROM jsonb_array_elements(p.data->'errors') er WHERE (er->>'resolved')::boolean IS NOT TRUE)
           ELSE 0 END AS active_errors,
      COALESCE((p.data->>'exercisesSolved')::int, 0) AS exercises_solved
    FROM users u
    LEFT JOIN progress p ON p.user_id = u.id
    LEFT JOIN invitations i ON i.id = u.invitation_id
    ORDER BY u.created_at DESC`;
  return NextResponse.json({ users: rows, currentUserId: auth.user.id });
}
