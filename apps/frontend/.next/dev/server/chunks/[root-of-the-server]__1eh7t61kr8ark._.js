module.exports=["[project]/apps/frontend/src/pages/api/[...path].ts [api] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>proxy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$pages$2f$api$2f$_backend$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/pages/api/_backend.ts [api] (ecmascript)");
;
const METHODS_WITH_BODY = new Set([
    'POST',
    'PUT',
    'PATCH'
]);
async function proxy(req, res) {
    const apiUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$pages$2f$api$2f$_backend$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["getBackendBaseUrl"])();
    if (!apiUrl) {
        return res.status(503).json({
            error: 'Portfolio API is not configured.'
        });
    }
    const pathSegments = req.query.path;
    const path = Array.isArray(pathSegments) ? pathSegments.join('/') : pathSegments;
    if (!path) {
        return res.status(404).json({
            error: 'Not found.'
        });
    }
    const targetUrl = new URL(path, `${apiUrl.replace(/\/+$/, '')}/`);
    const queryEntries = Object.entries(req.query).filter(([key])=>key !== 'path');
    for (const [key, value] of queryEntries){
        if (Array.isArray(value)) {
            for (const item of value){
                targetUrl.searchParams.append(key, item);
            }
            continue;
        }
        if (typeof value === 'string') {
            targetUrl.searchParams.append(key, value);
        }
    }
    const method = req.method ?? 'GET';
    const headers = new Headers();
    const contentType = req.headers['content-type'];
    if (typeof contentType === 'string') {
        headers.set('content-type', contentType);
    }
    const authorization = req.headers.authorization;
    if (typeof authorization === 'string') {
        headers.set('authorization', authorization);
    }
    const body = METHODS_WITH_BODY.has(method) && req.body !== undefined ? JSON.stringify(req.body) : undefined;
    try {
        const upstream = await fetch(targetUrl, {
            method,
            headers,
            body,
            redirect: 'error',
            signal: AbortSignal.timeout(10000)
        });
        res.status(upstream.status);
        const payload = await upstream.text();
        if (payload.length === 0) {
            return res.end();
        }
        const responseType = upstream.headers.get('content-type') ?? '';
        if (responseType.includes('application/json')) {
            return res.json(JSON.parse(payload));
        }
        return res.send(payload);
    } catch  {
        return res.status(502).json({
            error: 'Portfolio API is unavailable.'
        });
    }
}
}),"[project]/apps/frontend/src/pages/api/_backend.ts [api] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBackendBaseUrl",
    ()=>getBackendBaseUrl
]);
function getBackendBaseUrl() {
    const configuredBaseUrl = process.env.PORTFOLIO_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? null;
    if (!configuredBaseUrl) {
        return null;
    }
    return configuredBaseUrl.replace(/\/+$/, '').replace(/\/api$/, '');
}
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1eh7t61kr8ark._.js.map