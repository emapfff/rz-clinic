import { REVIEWS } from '@/lib/data';

/**
 * Fetch latest reviews from 2GIS Reviews API.
 * Falls back to static REVIEWS from data.js if env vars are missing or the request fails.
 *
 * Env vars required:
 *   TWOGIS_API_KEY    – API key from https://dev.2gis.com/
 *   TWOGIS_BRANCH_ID  – Branch/firm ID from the 2GIS URL
 *                       e.g. https://2gis.ru/astrakhan/firm/141265769429820
 *                       → TWOGIS_BRANCH_ID=141265769429820
 */
export async function fetchReviews(limit = 10) {
  const key      = process.env.TWOGIS_API_KEY;
  const branchId = process.env.TWOGIS_BRANCH_ID;

  if (!key || !branchId) {
    // Not configured yet — return static placeholder reviews
    return { reviews: REVIEWS.map(normalize2gisStatic), source: 'static' };
  }

  const url = new URL(
    `https://public-api.reviews.2gis.com/2.0/branches/${branchId}/reviews`
  );
  url.searchParams.set('key', key);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('sort_by', 'date_edited');
  url.searchParams.set('fields', 'meta.total_count,reviews.user,reviews.object');

  try {
    const res = await fetch(url.toString(), {
      // Next.js ISR: refresh cache every 30 minutes
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      console.error('[fetchReviews] 2GIS API error', res.status, await res.text());
      return { reviews: REVIEWS.map(normalize2gisStatic), source: 'static' };
    }

    const data = await res.json();
    const items = (data.reviews ?? []).map(normalize2gis);

    return {
      reviews: items,
      total: data.meta?.total_count ?? items.length,
      source: '2gis',
    };
  } catch (err) {
    console.error('[fetchReviews] network error:', err);
    return { reviews: REVIEWS.map(normalize2gisStatic), source: 'static' };
  }
}

/* ── Normalise 2GIS review object into a common shape ── */
function normalize2gis(r) {
  return {
    id:     r.id,
    name:   r.user?.name ?? 'Пациент',
    avatar: r.user?.photo_url ?? null,
    rating: r.rating ?? 5,
    text:   r.text ?? '',
    date:   r.date_edited ? formatDate(r.date_edited) : '',
    url:    r.url ?? null,
  };
}

/* ── Wrap static review into the same shape ── */
function normalize2gisStatic(r) {
  return {
    id:     r.name + r.date,
    name:   r.name,
    avatar: null,
    rating: 5,
    text:   r.text,
    date:   r.date,
    url:    null,
  };
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });
}
