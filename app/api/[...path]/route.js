// Server-side proxy: /api/<anything>  ->  ${BACKEND_URL}/api/<anything>
// BACKEND_URL is read at runtime from the Kubernetes ConfigMap,
// so the same image works in every environment.
export const dynamic = 'force-dynamic';

async function proxy(request, { params }) {
  const backend = process.env.BACKEND_URL || 'http://localhost:8080';
  const search = new URL(request.url).search;
  const target = `${backend}/api/${params.path.join('/')}${search}`;

  const init = {
    method: request.method,
    headers: { 'Content-Type': request.headers.get('content-type') || 'application/json' },
    cache: 'no-store',
  };
  if (!['GET', 'HEAD'].includes(request.method)) {
    init.body = await request.text();
  }

  try {
    const res = await fetch(target, init);
    const body = res.status === 204 ? null : await res.text();
    return new Response(body, {
      status: res.status,
      headers: { 'Content-Type': res.headers.get('content-type') || 'application/json' },
    });
  } catch (e) {
    return Response.json({ error: 'Backend unreachable', detail: String(e) }, { status: 502 });
  }
}

export { proxy as GET, proxy as POST, proxy as DELETE };
