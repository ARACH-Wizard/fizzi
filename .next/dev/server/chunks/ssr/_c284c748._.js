module.exports = [
"[project]/src/app/alpino_c4f18e8b.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "alpino_c4f18e8b-module__5LiIDa__className",
  "variable": "alpino_c4f18e8b-module__5LiIDa__variable",
});
}),
"[project]/src/app/alpino_c4f18e8b.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$alpino_c4f18e8b$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/alpino_c4f18e8b.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$alpino_c4f18e8b$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'alpino', 'alpino Fallback'"
    }
};
if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$alpino_c4f18e8b$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$alpino_c4f18e8b$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[project]/slicemachine.config.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"repositoryName":"sodadrink","adapter":"@slicemachine/adapter-next","libraries":["./src/slices"],"localSliceSimulatorURL":"http://localhost:3000/slice-simulator","apiEndpoint":""});}),
"[project]/src/prismicio.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createClient",
    ()=>createClient,
    "repositoryName",
    ()=>repositoryName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prismicio$2f$client$2f$dist$2f$createClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prismicio/client/dist/createClient.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prismicio$2f$next$2f$dist$2f$index$2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prismicio/next/dist/index.cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$slicemachine$2e$config$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/slicemachine.config.json (json)");
;
;
;
const repositoryName = process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || __TURBOPACK__imported__module__$5b$project$5d2f$slicemachine$2e$config$2e$json__$28$json$29$__["default"].repositoryName;
/**
 * The project's Prismic route resolvers. This list determines a Prismic document's URL.
 */ const routes = [
    {
        type: "page",
        uid: "home",
        path: "/"
    },
    {
        type: "page",
        path: "/:uid"
    }
];
function createClient(config = {}) {
    const client = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prismicio$2f$client$2f$dist$2f$createClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])(__TURBOPACK__imported__module__$5b$project$5d2f$slicemachine$2e$config$2e$json__$28$json$29$__["default"].apiEndpoint || repositoryName, {
        routes,
        fetchOptions: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : {
            next: {
                revalidate: 5
            }
        },
        ...config
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prismicio$2f$next$2f$dist$2f$index$2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["enableAutoPreviews"])({
        client
    });
    return client;
}
}),
"[project]/src/components/FizziLogo.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FizziLogo",
    ()=>FizziLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-rsc] (ecmascript)");
;
;
function FizziLogo(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        ...props,
        width: "166",
        height: "87",
        fill: "none",
        viewBox: "0 0 166 87",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])("group", props.className),
        "aria-labelledby": "fizzi-logo-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                id: "fizzi-logo-title",
                children: "Fizzi"
            }, void 0, false, {
                fileName: "[project]/src/components/FizziLogo.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                clipPath: "url(#clip0_342_66)",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("mask", {
                        id: "mask0_342_66",
                        style: {
                            maskType: "alpha"
                        },
                        width: "302",
                        height: "118",
                        x: "-5",
                        y: "-31",
                        maskUnits: "userSpaceOnUse",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: "transition-transform duration-500 ease-in-out group-hover:translate-y-[80%]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                fill: "currentColor",
                                className: "animate-slide-left",
                                d: "M45.3-31C24.9-31.7 15.9-26.6 0-16.4V87h342V-16.5l-4 1.7A74 74 0 0 1 297.3-7c-11.9-.3-24.7-5.7-38-11.3-14-5.9-28.6-12-43-12.6-20.4-.9-29.4 4.2-45.3 14.4l-4 1.7A74 74 0 0 1 126.3-7c-11.9-.3-24.7-5.7-38-11.3-14-5.9-28.6-12-43-12.6Z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FizziLogo.tsx",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/FizziLogo.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/FizziLogo.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        fill: "currentColor",
                        mask: "url(#mask0_342_66)",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M6.8 27.4c0-7.1.3-16.1 4.6-22.1C14.5 1 19.7-.2 24.7 0c5 .2 10 1.6 14.4 4.2.9.6 1.2 1.4 1.2 2.4a14.5 14.5 0 00-6.2 16l-.2.2c-.6.3-1.2-.1-1.6-.4L30.1 21c-.8-.5-1.6-.6-2.6-.6a2 2 0 00-2 1.4 11 11 0 00-1 5v14.9l8.5-2c1.4 0 2.2.9 2.2 2.2v9.9c0 1.4-.9 2-2.2 2l-8.3 2c.1 10.6.4 19.4.4 19.4 0 1.4-.9 1.8-2.2 1.8L9.5 75c-1.2-.1-2.2-.8-2.2-2.1L7 59.8l-4.8 1.1c-1.2 0-2.2-.6-2.2-2v-9.8c0-1.4.8-2.3 2.2-2.3l4.6-1V27.4zm32.3 49.2l-.5-36.9c0-1.4.2-2 2.2-2.2L54.1 35c1.3-.2 2.3.6 2.3 2v42.2c0 1.3-.8 2.1-2.3 1.8l-12.8-2c-1.3-.2-2.2-1.1-2.2-2.4zm56.4 9.8c1.4 0 2.6-.8 2.7-2.4v.2l.6-13.2c0-1.4-.4-3-2.2-3H78.5l18.1-19a6 6 0 001.6-4l.7-17.5c0-1.4-.3-3.1-2.1-2.6l-34.7 8c-1.3.2-2.1 1.2-2.1 2.6v10.3c0 1.4.8 2 2 2l14.7-1.2-16.5 20.1-1 1c-.3.4-.3 1.3-.3 1.7v10.3c0 1.3.7 2.1 2 2.3l34.6 4.4zm47.4-3.4c1.2-.1 1.7-1 1.7-2.2l-.4-11c0-1.3-.6-2.6-2.2-2.6l-17.7.1 16.5-16.6a4 4 0 001.4-3l.2-12.2a3 3 0 00-2-3.2l-36.2-8.2c-1.8.1-2.3 2-2.3 3.5l-.6 16c0 1.5.3 3 2.1 3l16.7 1.5-17 18.9-.6.7-.7.9c-.4.6-.5 1.6-.5 2.2l-.4 13.3c-.1 1.6 1.2 2.1 2.7 2.1l39.3-3.2zm3.4-47.1l.3 44.5v.1c0 1.2.5 2.1 1.9 2l13.1-1.4c1.4-.3 2.4-1 2.4-2.5V39.3c0-1.3-.8-2.2-2.2-2.3l-13.3-2.9c-1.5-.4-2.2.4-2.2 1.8zm16.5-10.5A10.8 10.8 0 10147.5 10a10.8 10.8 0 0015.3 15.4z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FizziLogo.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M58.2 22.9c.5-1.4.8-2.8.8-4.2h-.1a10.8 10.8 0 10-10.7 10.8 10.8 10.8 0 0010-6.6z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FizziLogo.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FizziLogo.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("mask", {
                        id: "path-3-inside-1_342_66",
                        fill: "#fff",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M6.8 27.4c0-7.1.3-16.1 4.6-22.1C14.5 1 19.7-.2 24.7 0c5 .2 10 1.6 14.4 4.2.9.6 1.2 1.4 1.2 2.4a14.5 14.5 0 00-6.2 16l-.2.2c-.6.3-1.2-.1-1.6-.4L30.1 21c-.8-.5-1.6-.6-2.6-.6a2 2 0 00-2 1.4 11 11 0 00-1 5v14.9l8.5-2c1.4 0 2.2.9 2.2 2.2v9.9c0 1.4-.9 2-2.2 2l-8.3 2c.1 10.6.4 19.4.4 19.4 0 1.4-.9 1.8-2.2 1.8L9.5 75c-1.2-.1-2.2-.8-2.2-2.1L7 59.8l-4.8 1.1c-1.2 0-2.2-.6-2.2-2v-9.8c0-1.4.8-2.3 2.2-2.3l4.6-1V27.4zm32.3 49.2l-.5-36.9c0-1.4.2-2 2.2-2.2L54.1 35c1.3-.2 2.3.6 2.3 2v42.2c0 1.3-.8 2.1-2.3 1.8l-12.8-2c-1.3-.2-2.2-1.1-2.2-2.4zm56.4 9.8c1.4 0 2.6-.8 2.7-2.4v.2l.6-13.2c0-1.4-.4-3-2.2-3H78.5l18.1-19a6 6 0 001.6-4l.7-17.5c0-1.4-.3-3.1-2.1-2.6l-34.7 8c-1.3.2-2.1 1.2-2.1 2.6v10.3c0 1.4.8 2 2 2l14.7-1.2-16.5 20.1-1 1c-.3.4-.3 1.3-.3 1.7v10.3c0 1.3.7 2.1 2 2.3l34.6 4.4zm47.4-3.4c1.2-.1 1.7-1 1.7-2.2l-.4-11c0-1.3-.6-2.6-2.2-2.6l-17.7.1 16.5-16.6a4 4 0 001.4-3l.2-12.2a3 3 0 00-2-3.2l-36.2-8.2c-1.8.1-2.3 2-2.3 3.5l-.6 16c0 1.5.3 3 2.1 3l16.7 1.5-17 18.9-.6.7-.7.9c-.4.6-.5 1.6-.5 2.2l-.4 13.3c-.1 1.6 1.2 2.1 2.7 2.1l39.3-3.2zm3.4-47.1l.3 44.5v.1c0 1.2.5 2.1 1.9 2l13.1-1.4c1.4-.3 2.4-1 2.4-2.5V39.3c0-1.3-.8-2.2-2.2-2.3l-13.3-2.9c-1.5-.4-2.2.4-2.2 1.8zm16.5-10.5A10.8 10.8 0 10147.5 10a10.8 10.8 0 0015.3 15.4z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FizziLogo.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M58.2 22.9c.5-1.4.8-2.8.8-4.2h-.1a10.8 10.8 0 10-10.7 10.8 10.8 10.8 0 0010-6.6z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FizziLogo.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FizziLogo.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        stroke: "currentColor",
                        strokeWidth: "4",
                        d: "M6.8 27.4c0-7.1.3-16.1 4.6-22.1C14.5 1 19.7-.2 24.7 0c5 .2 10 1.6 14.4 4.2.9.6 1.2 1.4 1.2 2.4a14.5 14.5 0 00-6.2 16l-.2.2c-.6.3-1.2-.1-1.6-.4L30.1 21c-.8-.5-1.6-.6-2.6-.6a2 2 0 00-2 1.4 11 11 0 00-1 5v14.9l8.5-2c1.4 0 2.2.9 2.2 2.2v9.9c0 1.4-.9 2-2.2 2l-8.3 2c.1 10.6.4 19.4.4 19.4 0 1.4-.9 1.8-2.2 1.8L9.5 75c-1.2-.1-2.2-.8-2.2-2.1L7 59.8l-4.8 1.1c-1.2 0-2.2-.6-2.2-2v-9.8c0-1.4.8-2.3 2.2-2.3l4.6-1V27.4zm32.3 49.2l-.5-36.9c0-1.4.2-2 2.2-2.2L54.1 35c1.3-.2 2.3.6 2.3 2v42.2c0 1.3-.8 2.1-2.3 1.8l-12.8-2c-1.3-.2-2.2-1.1-2.2-2.4zm56.4 9.8c1.4 0 2.6-.8 2.7-2.4v.2l.6-13.2c0-1.4-.4-3-2.2-3H78.5l18.1-19a6 6 0 001.6-4l.7-17.5c0-1.4-.3-3.1-2.1-2.6l-34.7 8c-1.3.2-2.1 1.2-2.1 2.6v10.3c0 1.4.8 2 2 2l14.7-1.2-16.5 20.1-1 1c-.3.4-.3 1.3-.3 1.7v10.3c0 1.3.7 2.1 2 2.3l34.6 4.4zm47.4-3.4c1.2-.1 1.7-1 1.7-2.2l-.4-11c0-1.3-.6-2.6-2.2-2.6l-17.7.1 16.5-16.6a4 4 0 001.4-3l.2-12.2a3 3 0 00-2-3.2l-36.2-8.2c-1.8.1-2.3 2-2.3 3.5l-.6 16c0 1.5.3 3 2.1 3l16.7 1.5-17 18.9-.6.7-.7.9c-.4.6-.5 1.6-.5 2.2l-.4 13.3c-.1 1.6 1.2 2.1 2.7 2.1l39.3-3.2zm3.4-47.1l.3 44.5v.1c0 1.2.5 2.1 1.9 2l13.1-1.4c1.4-.3 2.4-1 2.4-2.5V39.3c0-1.3-.8-2.2-2.2-2.3l-13.3-2.9c-1.5-.4-2.2.4-2.2 1.8zm16.5-10.5A10.8 10.8 0 10147.5 10a10.8 10.8 0 0015.3 15.4z",
                        mask: "url(#path-3-inside-1_342_66)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FizziLogo.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        stroke: "currentColor",
                        strokeWidth: "4",
                        d: "M58.2 22.9c.5-1.4.8-2.8.8-4.2h-.1a10.8 10.8 0 10-10.7 10.8 10.8 10.8 0 0010-6.6z",
                        mask: "url(#path-3-inside-1_342_66)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FizziLogo.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FizziLogo.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                    id: "clip0_342_66",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        fill: "currentColor",
                        d: "M0 0h166v87H0z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FizziLogo.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/FizziLogo.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/FizziLogo.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FizziLogo.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/Header.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FizziLogo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/FizziLogo.tsx [app-rsc] (ecmascript)");
;
;
function Header({}) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "flex justify-center py-4 -mb-28",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FizziLogo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FizziLogo"], {
            className: "h-20 z-10 cursor-pointer text-sky-800"
        }, void 0, false, {
            fileName: "[project]/src/components/Header.tsx",
            lineNumber: 9,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Header.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ViewCanvas.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ViewCanvas.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ViewCanvas.tsx <module evaluation>", "default");
}),
"[project]/src/components/ViewCanvas.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ViewCanvas.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ViewCanvas.tsx", "default");
}),
"[project]/src/components/ViewCanvas.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewCanvas$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/components/ViewCanvas.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewCanvas$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ViewCanvas.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewCanvas$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/Footer.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FizziLogo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/FizziLogo.tsx [app-rsc] (ecmascript)");
;
;
function Footer({}) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "bg-[#FEE832] text-[#FE6334]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative mx-auto flex w-full max-w-4xl justify-center px-4 py-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FizziLogo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FizziLogo"], {}, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 10,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 11,
                    columnNumber: 13
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 9,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$alpino_c4f18e8b$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/alpino_c4f18e8b.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prismicio$2f$next$2f$dist$2f$index$2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prismicio/next/dist/index.cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$prismicio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/prismicio.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Header.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewCanvas$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ViewCanvas.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Footer.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$alpino_c4f18e8b$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                className: "overflow-x-hidden bg-yellow-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/app/layout.tsx",
                        lineNumber: 26,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        children: [
                            children,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ViewCanvas$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/src/app/layout.tsx",
                                lineNumber: 29,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/layout.tsx",
                        lineNumber: 27,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/app/layout.tsx",
                        lineNumber: 32,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/layout.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prismicio$2f$next$2f$dist$2f$index$2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PrismicPreview"], {
                repositoryName: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$prismicio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["repositoryName"]
            }, void 0, false, {
                fileName: "[project]/src/app/layout.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/layout.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_c284c748._.js.map