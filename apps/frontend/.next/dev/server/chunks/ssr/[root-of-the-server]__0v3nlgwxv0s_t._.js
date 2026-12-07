module.exports=["[project]/apps/frontend/src/hooks/useExperiences.ts [ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useExperiences",
    ()=>useExperiences
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/lib/api.ts [ssr] (ecmascript)");
;
;
function useExperiences() {
    const [experiences, setExperiences] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const controller = new AbortController();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])('/experiences', {
            signal: controller.signal
        }).then(setExperiences).catch((err)=>{
            if (!controller.signal.aborted) setError(err);
        }).finally(()=>{
            if (!controller.signal.aborted) setLoading(false);
        });
        return ()=>controller.abort();
    }, []);
    async function createExperience(fields) {
        const experience = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])('/experiences', {
            method: 'POST',
            headers: {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authHeaders"])(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(fields)
        });
        setExperiences((current)=>[
                ...current,
                experience
            ]);
    }
    async function updateExperience(id, fields) {
        const experience = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])(`/experiences/${id}`, {
            method: 'PATCH',
            headers: {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authHeaders"])(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(fields)
        });
        setExperiences((current)=>current.map((entry)=>entry.id === id ? experience : entry));
    }
    async function deleteExperience(id) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])(`/experiences/${id}`, {
            method: 'DELETE',
            headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authHeaders"])()
        });
        setExperiences((current)=>current.filter((entry)=>entry.id !== id));
    }
    return {
        experiences,
        loading,
        error,
        createExperience,
        updateExperience,
        deleteExperience
    };
}
}),"[project]/apps/frontend/src/pages/experiences.tsx [ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ExperiencesPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$hooks$2f$useExperiences$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/hooks/useExperiences.ts [ssr] (ecmascript)");
;
;
function ExperiencesPage() {
    const { experiences, loading, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$hooks$2f$useExperiences$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useExperiences"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("main", {
        className: "mx-auto w-full max-w-5xl px-6 py-16 lg:px-10 lg:py-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                className: "font-display text-5xl text-stone-900 sm:text-6xl",
                children: "Experiences"
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-4 max-w-2xl text-sm leading-7 text-stone-600",
                children: "Professional roles and product work highlights."
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-6 text-sm text-stone-500",
                children: "Loading experiences…"
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                lineNumber: 11,
                columnNumber: 19
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-6 text-sm text-red-600",
                children: "Experiences are temporarily unavailable."
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                lineNumber: 12,
                columnNumber: 17
            }, this),
            !loading && !error && experiences.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-6 text-sm text-stone-500",
                children: "No experiences added yet."
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                lineNumber: 13,
                columnNumber: 58
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                className: "mt-8 space-y-4",
                children: experiences.map((experience)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                        className: "card-hover rounded-2xl border border-stone-200 bg-stone-50 p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-semibold text-stone-900",
                                children: experience.role
                            }, void 0, false, {
                                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                                lineNumber: 18,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm font-medium text-stone-700",
                                children: experience.company
                            }, void 0, false, {
                                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                                lineNumber: 19,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-xs uppercase tracking-[0.14em] text-stone-500",
                                children: [
                                    new Date(experience.startDate).toLocaleDateString(),
                                    " —",
                                    ' ',
                                    experience.endDate ? new Date(experience.endDate).toLocaleDateString() : 'Present'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-sm leading-7 text-stone-600",
                                children: experience.description
                            }, void 0, false, {
                                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this)
                        ]
                    }, experience.id, true, {
                        fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/frontend/src/pages/experiences.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0v3nlgwxv0s_t._.js.map