module.exports=["[project]/apps/frontend/src/pages/api/catalog/[collection].ts [api] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>catalog
]);
function getCatalogApiBaseUrl() {
    const configuredBaseUrl = process.env.PORTFOLIO_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? null;
    if (!configuredBaseUrl) {
        return null;
    }
    return configuredBaseUrl.replace(/\/+$/, '').replace(/\/api$/, '');
}
async function catalog(req, res) {
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).json({
            error: 'Method not allowed.'
        });
    }
    const { collection } = req.query;
    if (collection !== 'projects' && collection !== 'blog') {
        return res.status(404).json({
            error: 'Collection not found.'
        });
    }
    const apiUrl = getCatalogApiBaseUrl();
    if (!apiUrl) {
        return res.status(503).json({
            error: 'Portfolio API is not configured.'
        });
    }
    try {
        const upstream = await fetch(new URL(collection, `${apiUrl.replace(/\/+$/, '')}/`), {
            redirect: 'error',
            signal: AbortSignal.timeout(5000)
        });
        if (!upstream.ok) {
            return res.status(502).json({
                error: 'Portfolio API could not load this collection.'
            });
        }
        const body = await upstream.json();
        const records = body && typeof body === 'object' && 'data' in body ? body.data : body;
        if (!Array.isArray(records)) {
            return res.status(502).json({
                error: 'Portfolio API returned an invalid collection.'
            });
        }
        return res.status(200).json(records);
    } catch  {
        return res.status(502).json({
            error: 'Portfolio API is unavailable.'
        });
    }
}
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1a5w3o5j16x5g._.js.map