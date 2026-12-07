module.exports=[(()=>{"use strict";return["[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx [ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProjectsGrid
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$hooks$2f$useProjects$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/hooks/useProjects.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$components$2f$ui$2f$Dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/components/ui/Dialog.tsx [ssr] (ecmascript)");
;
;
;
;
function ProjectsGrid({ headingLevel = 'h2' }) {
    const { projects, loading, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$hooks$2f$useProjects$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useProjects"])();
    const [selectedProject, setSelectedProject] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('');
    const Heading = headingLevel;
    const ProjectHeading = headingLevel === 'h1' ? 'h2' : 'h2';
    const handleFilterChange = (event)=>{
        setFilter(event.target.value);
    };
    const filteredProjects = projects.filter((project)=>project.title.toLowerCase().includes(filter.toLowerCase()));
    const handleCloseModal = ()=>{
        setSelectedProject(null);
    };
    const artGradients = [
        'from-brand-200 via-brand-400 to-brand-700',
        'from-stone-200 via-stone-400 to-stone-700',
        'from-amber-200 via-orange-400 to-red-600',
        'from-blue-200 via-indigo-400 to-violet-600'
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
        className: "mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "mb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "mb-3 text-xs uppercase tracking-widest text-stone-500",
                        children: "Archive"
                    }, void 0, false, {
                        fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Heading, {
                        className: "font-display mb-4 text-5xl leading-[0.95] text-stone-900 sm:text-6xl lg:text-7xl",
                        children: [
                            "Projects",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: "text-brand-600",
                                children: "."
                            }, void 0, false, {
                                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                lineNumber: 36,
                                columnNumber: 19
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "max-w-xl text-lg text-stone-600",
                        children: "A curated collection of work spanning product design, engineering, and everything in between."
                    }, void 0, false, {
                        fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                className: "input-field w-full rounded-full border border-stone-300 bg-stone-50 px-5 py-3 text-sm text-stone-700 outline-none md:max-w-md",
                type: "text",
                placeholder: "Filter projects",
                "aria-label": "Filter projects",
                value: filter,
                onChange: handleFilterChange
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-5 text-sm text-stone-500",
                children: "Loading projects…"
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 49,
                columnNumber: 19
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-5 text-sm text-red-600",
                children: "Projects are temporarily unavailable."
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 50,
                columnNumber: 17
            }, this),
            !loading && !error && filteredProjects.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mt-5 text-sm text-stone-500",
                children: "No projects found."
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 51,
                columnNumber: 63
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "mt-10 grid grid-cols-1 gap-8 md:grid-cols-2",
                children: filteredProjects.map((project, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                        className: "project-card group card-hover block",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            className: "w-full cursor-pointer text-left",
                            onClick: ()=>setSelectedProject(project),
                            type: "button",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: `placeholder-art absolute inset-0 bg-gradient-to-br ${artGradients[index % artGradients.length]}`
                                        }, void 0, false, {
                                            fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                            lineNumber: 57,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "overlay absolute inset-0 flex items-center justify-center bg-stone-900/20 opacity-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex h-14 w-14 items-center justify-center rounded-full bg-stone-50 text-lg text-stone-900 opacity-0 transition-opacity group-hover:opacity-100",
                                                children: "↗"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                                lineNumber: 59,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                            lineNumber: 58,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                    lineNumber: 56,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "mb-2 flex items-start justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "mb-1 text-xs text-stone-500",
                                                    children: [
                                                        "Case Study · ",
                                                        2020 + project.id % 6
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                                    lineNumber: 66,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ProjectHeading, {
                                                    className: "font-display text-3xl text-stone-900 transition-colors group-hover:text-brand-600",
                                                    children: project.title
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                                    lineNumber: 67,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                            lineNumber: 65,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: "mt-2 text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-stone-900",
                                            children: "→"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                            lineNumber: 71,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                    lineNumber: 64,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "mb-4 text-stone-600",
                                    children: project.description
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                    lineNumber: 73,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-1.5",
                                    children: [
                                        'Design',
                                        'Engineering',
                                        'Web'
                                    ].map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: "rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600",
                                            children: tag
                                        }, tag, false, {
                                            fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                            lineNumber: 76,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                                    lineNumber: 74,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                            lineNumber: 55,
                            columnNumber: 13
                        }, this)
                    }, project.id, false, {
                        fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$components$2f$ui$2f$Dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: selectedProject !== null,
                title: selectedProject?.title,
                onClose: handleCloseModal,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    children: selectedProject?.content || selectedProject?.description
                }, void 0, false, {
                    fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                    lineNumber: 84,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
}),"[project]/apps/frontend/src/components/ui/Button.tsx [ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Button",
    ()=>Button,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
;
function Button({ variant = 'primary', type = 'button', ...props }) {
    let className = '';
    switch(variant){
        case 'primary':
            className = 'bg-blue-500 text-white hover:bg-blue-600';
            break;
        case 'secondary':
            className = 'bg-gray-500 text-white hover:bg-gray-600';
            break;
        case 'danger':
            className = 'bg-red-500 text-white hover:bg-red-600';
            break;
        default:
            className = 'bg-blue-500 text-white hover:bg-blue-600';
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
        type: type,
        ...props,
        className: [
            className,
            props.className
        ].filter(Boolean).join(' ')
    }, void 0, false, {
        fileName: "[project]/apps/frontend/src/components/ui/Button.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
const __TURBOPACK__default__export__ = Button;
}),"[project]/apps/frontend/src/components/ui/Dialog.tsx [ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Dialog",
    ()=>Dialog,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/components/ui/Button.tsx [ssr] (ecmascript)");
;
;
;
function Dialog({ isOpen, onClose, title = 'Dialog', children, ...props }) {
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const titleId = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useId"])();
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const dialog = dialogRef.current;
        if (!dialog || dialog.open === isOpen) return;
        if (isOpen) dialog.showModal();
        else dialog.close();
    }, [
        isOpen
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("dialog", {
        ref: dialogRef,
        "aria-labelledby": titleId,
        onCancel: (event)=>{
            event.preventDefault();
            onClose();
        },
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                id: titleId,
                children: title
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/ui/Dialog.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                onClick: onClose,
                children: "Close"
            }, void 0, false, {
                fileName: "[project]/apps/frontend/src/components/ui/Dialog.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/frontend/src/components/ui/Dialog.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = Dialog;
}),"[project]/apps/frontend/src/hooks/useProjects.ts [ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useProjects",
    ()=>useProjects
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/lib/api.ts [ssr] (ecmascript)");
;
;
const useProjects = ()=>{
    const [projects, setProjects] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const controller = new AbortController();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])('/catalog/projects', {
            signal: controller.signal
        }).then(setProjects).catch((err)=>{
            if (!controller.signal.aborted) setError(err);
        }).finally(()=>{
            if (!controller.signal.aborted) setLoading(false);
        });
        return ()=>controller.abort();
    }, []);
    async function createProject(fields) {
        const project = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])('/projects', {
            method: 'POST',
            headers: {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authHeaders"])(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(fields)
        });
        setProjects((current)=>[
                ...current,
                project
            ]);
    }
    async function updateProject(id, fields) {
        const project = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])(`/projects/${id}`, {
            method: 'PATCH',
            headers: {
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authHeaders"])(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(fields)
        });
        setProjects((current)=>current.map((entry)=>entry.id === id ? project : entry));
    }
    async function deleteProject(id) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["requestApi"])(`/projects/${id}`, {
            method: 'DELETE',
            headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authHeaders"])()
        });
        setProjects((current)=>current.filter((entry)=>entry.id !== id));
    }
    return {
        projects,
        loading,
        error,
        createProject,
        updateProject,
        deleteProject
    };
};
}),"[project]/apps/frontend/src/pages/projects.tsx [ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProjectsPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$components$2f$sections$2f$ProjectsGrid$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/frontend/src/components/sections/ProjectsGrid.tsx [ssr] (ecmascript)");
;
;
function ProjectsPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$frontend$2f$src$2f$components$2f$sections$2f$ProjectsGrid$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        headingLevel: "h1"
    }, void 0, false, {
        fileName: "[project]/apps/frontend/src/pages/projects.tsx",
        lineNumber: 4,
        columnNumber: 10
    }, this);
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__12wo7oswc39mk._.js.map