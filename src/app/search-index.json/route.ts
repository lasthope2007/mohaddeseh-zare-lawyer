import { getSearchIndex } from '@/lib/content';

export const dynamic = 'force-static';

/** Static search index: contains published content only. Drafts never enter it. */
export function GET() {
  return new Response(JSON.stringify(getSearchIndex()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
