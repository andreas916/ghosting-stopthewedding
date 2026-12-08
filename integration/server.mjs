import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';

const concepts = new Set([
  'museum-history-vocabulary', 'beach-river-vocabulary',
  'crafts-traditions-vocabulary', 'travel-vocabulary',
]);
const identifier = /^[a-zA-Z0-9_-]{1,80}$/;

function reply(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Cache-Control': 'no-store',
  });
  res.end(data ? JSON.stringify(data) : undefined);
}

async function readBody(req) {
  let bytes = 0;
  const chunks = [];
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes <= 8192) chunks.push(chunk);
  }
  if (bytes > 8192) return null;
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

function paceError(status) {
  if (status === 404) return [404, 'Kuis atau sesi ini belum tersedia di PACE.'];
  if (status === 409 || status === 422) return [status, 'PACE belum dapat memproses kuis atau jawaban ini.'];
  if (status === 429) return [429, 'PACE sedang menerima banyak permintaan. Coba lagi sebentar.'];
  return [503, 'Layanan kuis PACE belum dapat diakses. Coba lagi nanti.'];
}

export function createIntegrationServer({
  paceKey,
  paceUrl = 'https://placeholder.stei.site/api',
  ghostingUrl = 'https://stw.stei.site/api',
  fetcher = fetch,
} = {}) {
  const paceBase = paceUrl.replace(/\/+$/, '');
  const ghostingBase = ghostingUrl.replace(/\/+$/, '');
  const upstream = (url, options) => fetcher(url, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(6500), ...options,
  });

  return createServer(async (req, res) => {
    if (req.method === 'OPTIONS') return reply(res, 204);
    if (req.method === 'GET' && req.url === '/api/health') {
      return reply(res, 200, {service: 'GHOSTING Integration', pace_configured: Boolean(paceKey)});
    }
    const material = req.url?.match(/^\/api\/pace\/concepts\/([a-z-]+)\/materials$/)?.[1];
    if (req.method === 'GET' && (req.url === '/api/pace/concepts' || concepts.has(material))) {
      const path = material ? '/concepts/' + material + '/materials' : '/concepts';
      try {
        const result = await upstream(paceBase + path, {method: 'GET'});
        if (result.ok) return reply(res, 200, await result.json());
        const [status, message] = paceError(result.status);
        return reply(res, status, {message});
      } catch {
        return reply(res, 503, {message: 'Materi PACE belum dapat diakses.'});
      }
    }
    const start = req.url === '/api/pace/assessments';
    const assessmentId = req.url?.match(/^\/api\/pace\/assessments\/([a-zA-Z0-9_-]{1,80})\/submit$/)?.[1];
    if (req.method !== 'POST' || (!start && !assessmentId)) return reply(res, 404, {message: 'Endpoint tidak tersedia.'});
    if (!paceKey) return reply(res, 503, {message: 'Akses mitra PACE belum dikonfigurasi.'});

    const authorization = req.headers.authorization;
    if (!/^Bearer [^\s]+$/.test(authorization ?? '')) return reply(res, 401, {message: 'Masuk ke akun GHOSTING untuk mengikuti kuis.'});

    try {
      const body = await readBody(req);
      if (!body || (start ? !concepts.has(body.concept_id) : !Array.isArray(body.answers))) {
        return reply(res, 400, {message: 'Permintaan kuis tidak valid.'});
      }

      const auth = await upstream(ghostingBase + '/auth/auth-refresh', {headers: {Authorization: authorization}});
      if (auth.status === 401 || auth.status === 403) return reply(res, 401, {message: 'Sesi GHOSTING tidak berlaku.'});
      if (!auth.ok) return reply(res, 503, {message: 'Akun GHOSTING belum dapat diperiksa.'});
      const {record} = await auth.json();
      if (typeof record?.id !== 'string' || !identifier.test(record.id)) return reply(res, 502, {message: 'Respons akun GHOSTING tidak sesuai.'});

      const learner = createHash('sha256').update(ghostingBase + '\0' + record.id).digest('hex');
      const path = '/partner/learners/' + learner + '/assessments' + (start ? '' : '/' + assessmentId + '/submit');
      const result = await upstream(paceBase + path, {
        headers: {'Content-Type': 'application/json', 'X-API-Key': paceKey},
        body: JSON.stringify(start ? {concept_id: body.concept_id} : {answers: body.answers}),
      });
      if (!result.ok) {
        const [status, message] = paceError(result.status);
        return reply(res, status, {message});
      }
      return reply(res, result.status, await result.json());
    } catch {
      return reply(res, 503, {message: 'Layanan kuis belum dapat diakses. Coba lagi nanti.'});
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = createIntegrationServer({
    paceKey: process.env.PACE_PARTNER_API_KEY?.trim(),
    paceUrl: process.env.PACE_API_URL,
    ghostingUrl: process.env.GHOSTING_API_URL,
  });
  const port = Number(process.env.PORT || 8788);
  server.listen(port, '0.0.0.0', () => console.log(`GHOSTING Integration listening on ${port}`));
}
