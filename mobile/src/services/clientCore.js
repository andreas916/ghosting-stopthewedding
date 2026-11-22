// No native dependencies: reusable in the app and the request contract tests.
export function normalizeBaseUrl(value) {
  const url = new URL(String(value).trim());
  if (!['http:','https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error('Gunakan alamat HTTP atau HTTPS tanpa kredensial, query, atau fragmen.');
  let path = url.pathname.replace(/\/+$/, '');
  if (!path) path = '/api';
  return `${url.origin}${path}`;
}
export function createClient(getBaseUrl, fetcher = fetch, timeoutMs = 15000) {
  return async (path, options = {}) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetcher(`${normalizeBaseUrl(getBaseUrl())}${path}`, {
        method: options.method || 'GET', signal: controller.signal,
        headers: {Accept:'application/json',...(options.body !== undefined ? {'Content-Type':'application/json'} : {}),...(options.token ? {Authorization:`Bearer ${options.token}`} : {})},
        ...(options.body !== undefined ? {body:JSON.stringify(options.body)} : {}),
      });
      const text = await response.text();
      let data; try { data = text ? JSON.parse(text) : null; } catch { data = null; }
      if (!response.ok) {
        let message = data?.message || `Layanan belum dapat diakses (${response.status}). Periksa koneksi atau alamat layanan.`;
        if (path.includes('auth-with-password') && response.status === 400) message = 'Email atau password salah.';
        if (response.status === 401) message = 'Sesi tidak berlaku. Silakan masuk kembali.';
        const error = new Error(message); error.status = response.status; error.details = data?.data; throw error;
      }
      if (response.status !== 204 && data === null) throw new Error('Respons layanan tidak sesuai. Periksa alamat koneksi.');
      return data;
    } catch (error) {
      if (controller.signal.aborted) throw new Error('Layanan terlalu lama merespons. Coba lagi sebentar.');
      if (error instanceof TypeError) throw new Error('Tidak dapat terhubung. Periksa internet dan pastikan layanan GHOSTING aktif.');
      throw error;
    } finally {clearTimeout(timer);}
  };
}
