module.exports=["[project]/apps/frontend/src/pages/admin-dashboard.tsx [ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminDashboardPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_1bf3df2c2f7e94901149c9cc662b84eb$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_1bf3df2c2f7e94901149c9cc662b84eb/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_1bf3df2c2f7e94901149c9cc662b84eb$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_1bf3df2c2f7e94901149c9cc662b84eb/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$providers$2f$AuthProvider$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/providers/AuthProvider.tsx [ssr] (ecmascript)");
;
;
;
;
;
function AdminDashboardPage() {
    const { user, loading, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$providers$2f$AuthProvider$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useAuth"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_1bf3df2c2f7e94901149c9cc662b84eb$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!loading && !user) {
            void router.replace('/admin-login');
            return;
        }
        if (!loading && user && user.role !== 'admin') {
            logout();
            void router.replace('/admin-login');
        }
    }, [
        loading,
        logout,
        router,
        user
    ]);
    if (loading || !user) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("main", {
            className: "mx-auto w-full max-w-5xl px-6 py-16 text-sm text-stone-500",
            children: "Loading dashboard…"
        }, void 0, false, {
            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
            lineNumber: 23,
            columnNumber: 12
        }, this);
    }
    const modules = [
        {
            href: '/dashboard/admin/projects',
            title: 'Manage Projects',
            description: 'Create and curate your project showcase.'
        },
        {
            href: '/dashboard/admin/blog',
            title: 'Manage Blog Posts',
            description: 'Draft, publish, and revise articles.'
        },
        {
            href: '/dashboard/admin/skills',
            title: 'Manage Skills',
            description: 'Maintain skills and proficiency levels.'
        },
        {
            href: '/dashboard/admin/experiences',
            title: 'Manage Experiences',
            description: 'Edit timeline and career highlights.'
        },
        {
            href: '/dashboard/admin/messages',
            title: 'Manage Messages',
            description: 'Review and respond to contact submissions.'
        },
        {
            href: '/dashboard/admin/profile',
            title: 'Admin Profile',
            description: 'Update profile and account preferences.'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("main", {
        className: "mx-auto w-full max-w-7xl px-6 py-16 lg:py-20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "animate-fade-in grid gap-8 lg:grid-cols-[270px_1fr]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("aside", {
                    className: "h-fit rounded-3xl border border-stone-200/80 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-6 text-stone-100 shadow-[0_16px_40px_-24px_rgba(28,25,23,0.8)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-xs uppercase tracking-[0.18em] text-stone-300",
                            children: "Admin Workspace"
                        }, void 0, false, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                            className: "font-display mt-3 text-4xl",
                            children: "Dashboard"
                        }, void 0, false, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "mt-3 text-sm text-stone-300",
                            children: user.email
                        }, void 0, false, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "mt-6 space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl bg-white/10 px-4 py-2.5 text-sm text-white",
                                    children: "Overview"
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl border border-white/25 px-4 py-2.5 text-sm text-stone-100",
                                    children: "Content tools"
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 44,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl border border-white/25 px-4 py-2.5 text-sm text-stone-100",
                                    children: "Analytics"
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl border border-white/25 px-4 py-2.5 text-sm text-stone-100",
                                    children: "Settings"
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 46,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            className: "btn-primary mt-6 w-full rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-stone-900 transition hover:bg-stone-100",
                            onClick: ()=>{
                                logout();
                                void router.push('/admin-login');
                            },
                            type: "button",
                            children: "Logout"
                        }, void 0, false, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                            className: "rounded-3xl border border-stone-200/80 bg-white/95 p-7 shadow-[0_14px_38px_-28px_rgba(28,25,23,0.55)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-xs uppercase tracking-[0.16em] text-stone-500",
                                    children: "Admin Dashboard"
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                    className: "font-display mt-2 text-4xl text-stone-900",
                                    children: "Content Management"
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-sm leading-7 text-stone-600",
                                    children: "Manage portfolio data, publishing workflows, and inbound messages from one centralized workspace."
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "grid gap-4 md:grid-cols-2",
                            children: modules.map((module)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_1bf3df2c2f7e94901149c9cc662b84eb$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "card-hover rounded-2xl border border-stone-200/80 bg-white p-5 text-stone-700 no-underline shadow-[0_12px_30px_-24px_rgba(28,25,23,0.5)] transition hover:border-stone-900 hover:text-stone-900",
                                    href: module.href,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                            className: "text-base font-semibold",
                                            children: module.title
                                        }, void 0, false, {
                                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                            lineNumber: 76,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-sm leading-6 text-stone-600",
                                            children: module.description
                                        }, void 0, false, {
                                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                            lineNumber: 77,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, module.href, true, {
                                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
            lineNumber: 37,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/frontend/src/pages/admin-dashboard.tsx",
        lineNumber: 36,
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1w15qa0m7rlmp._.js.map