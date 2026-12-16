
export const FeatureSupportGroup = ({
    feature,
    runtime,
    title,
    children
}) => {
    // All accordions are expanded by default
    const defaultOpen = false;

    const runtimeTitles = {
        webCanvas: "Web - Canvas",
        webWebGL: "Web - WebGL (Legacy)",
        webWebGL2: "Web - WebGL2",
        webCanvasLite: "Web - Canvas Lite",
        reactCanvas: "React - Canvas",
        reactCanvasLite: "React - Canvas Lite",
        reactWebGL: "React - WebGL (Legacy)",
        reactWebGL2: "React - WebGL2",
        reactNative: "React Native",
        reactNativeLegacy: "React Native (Legacy)",
        flutter: "Flutter",
        apple: "Apple",
        android: "Android",
        cpp: "C++",
        unity: "Unity",
        unreal: "Unreal",
    }

    // Do not include legacy runtimes
    const runtimesInOrder = [
        "webWebGL2",
        "webCanvas",
        "webCanvasLite",
        "reactWebGL2",
        "reactCanvas",
        "reactCanvasLite",
        "reactNative",
        "flutter",
        "apple",
        "android",
        "cpp",
        "unity",
        "unreal",
        "webWebGL",
        "reactWebGL",
        "reactNativeLegacy",
    ]

    const legacyRuntimes = [
        "webWebGL",
        "reactWebGL",
        "reactNativeLegacy",
    ]

    const featuresInOrder = [
        "scriptFetch",
        "animaScript",
        "layerMasks",
        "bitmapCache",
        "artboardFills",
        "componentMeshes",
        "imageFills",
        "innerOuterStrokes",
        "angularGradients",
        "additiveStrength",
        "gamepad",
        "textInput",
        "focus",
        "statefulComponents",
        "gpuCanvas",
        "globalViewModels",
        "dataBindingFonts",
        "semantics",
        "scripting",
        "dataBindingListsImagesArtboards",
        "rightToLeftLayoutsText",
        "textFollowPath",
        "dataBinding",
        "vectorFeathering",
        "nSlicing",
        "layouts",
        "fallbackFonts",
        "audio",
        "outOfBandAssets",
        "text",
        "cachingARiveFile",
        "events",
        "nestedText",
    ]

    const features = {
        layerMasks: {
            title: "Layer Masks",
            runtimes: {
                webCanvas: { supported: false, description: "Not supported" },
                webCanvasLite: { supported: false, description: "Not supported" },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.50.0" },
                reactCanvas: { supported: false, description: "Not supported" },
                reactCanvasLite: { supported: false, description: "Not supported" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.39.0" },
                reactNative: { supported: true, partial: true, version: "0.5.13", description: "GPU Canvas required" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: true, version: "0.15.0-dev.4", description: "Rive Renderer only" },
                apple: { supported: true, partial: true, version: "6.28.0", description: "GPU Canvas required; no simulators" },
                android: { supported: true, version: "11.16.3", description: "GPU Canvas required" },
                cpp: { supported: true, description: "GPU Canvas required" },
                unity: { supported: true, version: "0.5.2-exp.9" },
                unreal: { supported: true, partial: true, version: "0.4.26-weekly_2026_10_03", description: "Requires -riveRenderOverride=raster" }
            }
        },
        bitmapCache: {
            title: "Bitmap Cache",
            runtimes: {
                webWebGL2: { supported: true, version: "2.49.2" },
                webCanvas: { supported: false, description: "Not supported; draws without caching" },
                webCanvasLite: { supported: false, description: "Not supported; draws without caching" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.38.1" },
                reactCanvas: { supported: false, description: "Not supported; draws without caching" },
                reactCanvasLite: { supported: false, description: "Not supported; draws without caching" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.5.13", description: "GPU Canvas required" },
                flutter: { supported: true, version: "0.15.0-dev.4", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.27.0", description: "GPU Canvas required" },
                android: { supported: true, version: "11.16.1", description: "GPU Canvas required" },
                cpp: { supported: true, description: "GPU Canvas required" },
                unity: { supported: true, version: "0.5.2-exp.9" },
                unreal: { supported: true, version: "0.4.26" },
            }
        },
        artboardFills: {
            title: "Artboard Paint",
            runtimes: {
                webWebGL2: { supported: true, version: "2.49.1" },
                webCanvas: { supported: false, description: "Not supported; the fill is not drawn" },
                webCanvasLite: { supported: false, description: "Not supported; the fill is not drawn" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.38.1" },
                reactCanvas: { supported: false, description: "Not supported; the fill is not drawn" },
                reactCanvasLite: { supported: false, description: "Not supported; the fill is not drawn" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, partial: true, version: "0.5.13", description: "GPU Canvas required; iOS coming soon" },
                flutter: { supported: true, version: "0.15.0-dev.4", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.30.0", description: "GPU Canvas required" },
                android: { supported: true, version: "11.16.1", description: "GPU Canvas required" },
                cpp: { supported: true, description: "GPU Canvas required" },
                unity: { supported: true, version: "0.5.2-exp.9" },
                unreal: { supported: true, version: "0.4.26-weekly_2026_10_17_hotfix" },
            }
        },
        componentMeshes: {
            title: "Mesh and N-Slice on Components",
            runtimes: {
                webWebGL2: { supported: true, version: "2.49.2" },
                webCanvas: { supported: false, description: "Not supported; draws undeformed" },
                webCanvasLite: { supported: false, description: "Not supported; draws undeformed" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.38.1" },
                reactCanvas: { supported: false, description: "Not supported; draws undeformed" },
                reactCanvasLite: { supported: false, description: "Not supported; draws undeformed" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.5.13", description: "GPU Canvas required" },
                flutter: { supported: true, version: "0.15.0-dev.4", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.29.0", description: "GPU Canvas required" },
                android: { supported: true, version: "11.16.1", description: "GPU Canvas required" },
                cpp: { supported: true, description: "GPU Canvas required" },
                unity: { supported: true, version: "0.5.2-exp.9" },
                unreal: { supported: true, version: "0.4.26-weekly_2026_10_10" },
            }
        },
        imageFills: {
            title: "Image Paint",
            runtimes: {
                webWebGL2: { supported: true, version: "2.50.0" },
                webCanvas: { supported: true, version: "2.50.0" },
                webCanvasLite: { supported: false, description: "Not supported" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.39.0" },
                reactCanvas: { supported: true, version: "4.39.0" },
                reactCanvasLite: { supported: false, description: "Not supported" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.5.13" },
                flutter: { supported: true, version: "0.15.0-dev.2", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.27.0" },
                android: { supported: true, version: "11.16.3" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.5.2-exp.9" },
                unreal: { supported: true, version: "0.4.26" },
            }
        },
        innerOuterStrokes: {
            title: "Inner and Outer Strokes",
            runtimes: {
                webWebGL2: { supported: true, version: "2.49.1" },
                webCanvas: { supported: true, version: "2.49.0" },
                webCanvasLite: { supported: false, description: "Not supported" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.38.1" },
                reactCanvas: { supported: true, version: "4.38.1" },
                reactCanvasLite: { supported: false, description: "Not supported" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.5.12" },
                flutter: { supported: true, version: "0.15.0-dev.4", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.28.1" },
                android: { supported: true, version: "11.16.0" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.5.2-exp.7" },
                unreal: { supported: true, version: "0.4.26-weekly_2026_10_03" },
            }
        },
        angularGradients: {
            title: "Angular Gradients",
            runtimes: {
                webWebGL2: { supported: true, version: "2.45.1" },
                webCanvas: { supported: true, version: "2.49.0" },
                webCanvasLite: { supported: true, version: "2.49.0" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.37.1" },
                reactCanvas: { supported: true, version: "4.38.1" },
                reactCanvasLite: { supported: true, version: "4.38.1" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.5.12" },
                flutter: { supported: true, version: "0.15.0-dev.4", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.29.0" },
                android: { supported: true, version: "11.15.0" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.5.2-exp.6" },
                unreal: { supported: true, version: "0.4.26-weekly_2026_10_31" },
            }
        },
        additiveStrength: {
            title: "Additive Blending",
            runtimes: {
                webWebGL2: { supported: true, version: "2.49.1" },
                webCanvas: { supported: true, partial: true, version: "2.49.2", description: "Any strength above 0% draws at 100%" },
                webCanvasLite: { supported: true, partial: true, version: "2.49.2", description: "Any strength above 0% draws at 100%" },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.38.1" },
                reactCanvas: { supported: true, partial: true, version: "4.38.1", description: "Any strength above 0% draws at 100%" },
                reactCanvasLite: { supported: true, partial: true, version: "4.38.1", description: "Any strength above 0% draws at 100%" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.5.13" },
                flutter: { supported: true, version: "0.15.0-dev.3", description: "Rive Renderer only" },
                apple: { supported: true, version: "6.28.0" },
                android: { supported: true, version: "11.16.1" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.5.2-exp.9" },
                unreal: { supported: true, version: "0.4.26-weekly_2026_09_26" },
            }
        },
        gamepad: {
            title: "Gamepad",
            runtimes: {
                webCanvas: { supported: true, version: "2.48.0+" },
                webCanvasLite: { supported: true, version: "2.48.0+" },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.48.0+" },
                reactCanvas: { supported: true, version: "4.38.0+" },
                reactCanvasLite: { supported: true, version: "4.38.0+" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.38.0+" },
                reactNative: { supported: false, description: "Coming soon" },
                reactNativeLegacy: { supported: false, description: "Coming soon" },
                flutter: { supported: false, description: "Coming soon" },
                apple: { supported: false, description: "Coming soon" },
                android: { supported: false, description: "Coming soon" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: false, description: "Coming soon" },
                unreal: { supported: false, description: "Coming soon" }
            }
        },
        textInput: {
            title: "Text Input",
            runtimes: {
                webCanvas: { supported: true, version: "2.44.0" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.44.0" },
                reactCanvas: { supported: true, version: "4.36.0" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.36.0" },
                reactNative: { supported: false, description: "Coming soon" },
                reactNativeLegacy: { supported: false, description: "Coming soon" },
                flutter: { supported: true, version: "0.15.0-dev.3" },
                apple: { supported: false, description: "Coming soon" },
                android: { supported: false, description: "Coming soon" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: false, description: "Coming soon" },
                unreal: { supported: true, version: "0.4.26" }
            }
        },
        focus: {
            title: "Focus",
            runtimes: {
                webCanvas: { supported: true, version: "2.44.0+" },
                webCanvasLite: { supported: true, version: "2.44.0+" },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.44.0+" },
                reactCanvas: { supported: true, version: "4.36.0+" },
                reactCanvasLite: { supported: true, version: "4.36.0+" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.36.0+" },
                reactNative: { supported: false, description: "Coming soon" },
                reactNativeLegacy: { supported: false, description: "Coming soon" },
                flutter: { supported: true, version: "0.15.0-dev.3" },
                apple: { supported: true, partial: true, version: "6.30.0", description: "Swift Concurrency API. Native navigation varies by platform" },
                android: { supported: false, description: "Coming soon" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: false, description: "Coming soon" },
                unreal: { supported: false, description: "Coming soon" }
            }
        },
        statefulComponents: {
            title: "Stateful Components",
            runtimes: {
                webCanvas: { supported: true, version: "2.33.0+" },
                webCanvasLite: { supported: true, version: "2.33.0+" },
                webWebGL: { supported: true, version: "2.33.0+" },
                webWebGL2: { supported: true, version: "2.33.0+" },
                reactCanvas: { supported: true, version: "4.25.0+" },
                reactCanvasLite: { supported: true, version: "4.25.0+" },
                reactWebGL: { supported: true, version: "4.25.0+" },
                reactWebGL2: { supported: true, version: "4.25.0+" },
                reactNative: { supported: true, version: "0.3.1+" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: true, version: "0.14.1+" },
                apple: { supported: true, version: "6.16.0+" },
                android: { supported: true, version: "11.2.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.4.5" },
                unreal: { supported: true, version: "0.4.25" }
            }
        },
        gpuCanvas: {
            title: "GPU Canvas",
            runtimes: {
                webCanvas: { supported: false, na: true },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.42.0+" },
                reactCanvas: { supported: false, na: true },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.34.0+" },
                reactNative: { supported: true, version: "0.5.7+", description: "iOS also supported from 0.5.3" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: true, version: "0.15.0-dev.1" },
                apple: { supported: true, version: "6.25.0" },
                android: { supported: true, version: "11.14.2+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.5.2-exp.8" },
                unreal: { supported: true, version: "0.4.26" }
            }
        },
        scriptFetch: {
            title: "Fetch in scripts",
            runtimes: {
                webCanvas: { supported: false, description: "Not supported" },
                webCanvasLite: { supported: false, description: "Not supported" },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.60.0" },
                reactCanvas: { supported: false, description: "Not supported" },
                reactCanvasLite: { supported: false, description: "Not supported" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.44.0" },
                reactNative: { supported: false, description: "Coming soon" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: false, description: "Coming soon" },
                apple: { supported: false, description: "Coming soon" },
                android: { supported: false, description: "Coming soon" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: false, description: "Coming soon" },
                unreal: { supported: false, description: "Coming soon" }
            }
        },
        globalViewModels: {
            title: "Global View Models",
            runtimes: {
                webCanvas: { supported: true, version: "2.39.2+" },
                webCanvasLite: { supported: true, version: "2.39.2+" },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.39.2+" },
                reactCanvas: { supported: true, version: "4.31.0+" },
                reactCanvasLite: { supported: true, version: "4.31.0+" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.31.0+" },
                reactNative: { supported: false, description: "Coming soon" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: false, description: "Coming soon" },
                apple: { supported: true, version: "6.28.0+" },
                android: { supported: true, version: "11.11.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.4.5-canary.34+" },
                unreal: { supported: false, description: "Coming soon" }
            }
        },
        dataBindingFonts: {
            title: "Data Binding Fonts",
            runtimes: {
                webCanvas: { supported: true, version: "2.39.2+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.39.2+" },
                reactCanvas: { supported: true, version: "4.31.0+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.31.0+" },
                reactNative: { supported: false, description: "Coming soon" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: false, description: "Coming soon" },
                apple: { supported: true, version: "6.28.0+" },
                android: { supported: true, version: "11.13.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.4.5-canary.36+" },
                unreal: { supported: false, description: "Coming soon" }
            }
        },
        semantics: {
            title: "Semantics",
            runtimes: {
                webCanvas: { supported: true, version: "2.39.0+" },
                webCanvasLite: { supported: true, version: "2.39.0+" },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.39.0+" },
                reactCanvas: { supported: true, version: "4.30.0+" },
                reactCanvasLite: { supported: true, version: "4.30.0+" },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.30.0+" },
                reactNative: { supported: true, version: "0.5.0+", description: "iOS only" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: true, version: "0.15.0" },
                apple: { supported: true, version: "6.21.0" },
                android: { supported: true, version: "11.10.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: false, description: "Not yet supported" },
                unreal: { supported: false, description: "Not yet supported" }
            }
        },
        animaScript: {
            title: "AnimaScript",
            runtimes: {
                webCanvas: { supported: true, version: "2.44.1+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.44.1+" },
                reactCanvas: { supported: true, version: "4.37.0+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.37.0+" },
                reactNative: { supported: false, description: "Not yet supported" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: false, description: "Not yet supported" },
                apple: { supported: false, description: "Not yet supported" },
                android: { supported: false, description: "Not yet supported" },
                cpp: { supported: true, version: "runtime-v0.1.536+" },
                unity: { supported: false, description: "Not yet supported" },
                unreal: { supported: false, description: "Not yet supported" }
            }
        },
        scripting: {
            title: "Scripting",
            runtimes: {
                webCanvas: { supported: true, version: "2.34.0+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.34.0+" },
                webWebGL2: { supported: true, version: "2.34.0+" },
                reactCanvas: { supported: true, version: "4.26.0+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.26.0+" },
                reactWebGL2: { supported: true, version: "4.26.0+" },
                reactNative: { supported: true, version: "0.1.5+" },
                reactNativeLegacy: { supported: true, version: "9.8.0+" },
                flutter: { supported: true, version: "0.14.1" },
                apple: { supported: true, version: "6.13.0+" },
                android: { supported: true, version: "11.1.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.4.1-canary.33+" },
                unreal: { supported: true, version: "0.4.20+" }
            }
        },
        dataBindingListsImagesArtboards: {
            title: "Data Binding - Lists, Images, and Artboards",
            runtimes: {
                webCanvas: { supported: true, version: "2.30.3+" },
                webCanvasLite: { supported: true, version: "2.30.3+" },
                webWebGL: { supported: true, version: "2.30.3+" },
                webWebGL2: { supported: true, version: "2.30.3+" },
                reactCanvas: { supported: true, version: "4.22.0+" },
                reactCanvasLite: { supported: true, version: "4.22.0+" },
                reactWebGL: { supported: true, version: "4.22.0+" },
                reactWebGL2: { supported: true, version: "4.22.0+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.11.0+" },
                android: { supported: true, version: "10.4.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.3.7-canary.142" },
                unreal: { supported: true, description: "Supported" }
            }
        },
        rightToLeftLayoutsText: {
            title: "Right to Left Layouts & Text",
            runtimes: {
                webCanvas: { supported: true, version: "2.26.7+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.26.7+" },
                webWebGL2: { supported: true, version: "2.26.7+" },
                reactCanvas: { supported: true, version: "4.18.6+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.18.6+" },
                reactWebGL2: { supported: true, version: "4.18.6+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "9.2.1+" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.7.4+" },
                android: { supported: true, version: "10.0.4" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.3.5+" },
                unreal: { supported: true, version: "0.3.0a-gh" }
            }
        },
        textFollowPath: {
            title: "Text Follow Path",
            runtimes: {
                webCanvas: { supported: true, version: "2.26.7+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.26.7+" },
                webWebGL2: { supported: true, version: "2.26.7+" },
                reactCanvas: { supported: true, version: "4.18.6+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.18.6+" },
                reactWebGL2: { supported: true, version: "4.18.6+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "9.2.1+" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.7.4+" },
                android: { supported: true, version: "10.0.4" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.3.5+" },
                unreal: { supported: true, version: "0.3.0a-gh" }
            }
        },
        dataBinding: {
            title: "Data Binding",
            runtimes: {
                webCanvas: { supported: true, version: "2.26.6+" },
                webCanvasLite: { supported: true, version: "2.26.6+" },
                webWebGL: { supported: true, version: "2.26.6+" },
                webWebGL2: { supported: true, version: "2.26.6+" },
                reactCanvas: { supported: true, version: "4.20.0+" },
                reactCanvasLite: { supported: true, version: "4.20.0+" },
                reactWebGL: { supported: true, version: "4.20.0+" },
                reactWebGL2: { supported: true, version: "4.20.0+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "9.3.0+" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.8.0+" },
                android: { supported: true, version: "10.1.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.3.6-canary.27" },
                unreal: { supported: true, version: "0.3.0a-gh" }
            }
        },
        vectorFeathering: {
            title: "Vector Feathering",
            runtimes: {
                webWebGL2: { supported: true, version: "2.26.0+" },
                webCanvas: { supported: true, partial: true, version: "2.44.1+", description: "No dithering" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.18.0+" },
                reactCanvas: { supported: true, partial: true, version: "4.37.0+", description: "No dithering" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: false, description: "Not supported" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "9.0.0+" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.6.0+" },
                android: { supported: true, version: "10.0.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.3.3-canary.72+" },
                unreal: { supported: true, version: "0.3.0a-gh" }
            }
        },
        nSlicing: {
            title: "N-Slicing",
            runtimes: {
                webCanvas: { supported: true, version: "2.23.11+" },
                webCanvasLite: { supported: true, version: "2.23.11+" },
                webWebGL: { supported: true, version: "2.23.11+" },
                webWebGL2: { supported: true, version: "2.23.11+" },
                reactCanvas: { supported: true, version: "4.16.7+" },
                reactCanvasLite: { supported: true, version: "4.16.7+" },
                reactWebGL: { supported: true, version: "4.16.7+" },
                reactWebGL2: { supported: true, version: "4.16.7+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "8.2.0+" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.4.0+" },
                android: { supported: true, version: "9.12.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.2.2-canary.22+" },
                unreal: { supported: true, version: "0.2.2+" }
            }
        },
        layouts: {
            title: "Layouts",
            runtimes: {
                webWebGL2: { supported: true, version: "2.23.3+" },
                webCanvas: { supported: true, version: "2.23.3+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.23.3+" },
                reactCanvas: { supported: true, version: "4.16.0+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.16.0+" },
                reactWebGL2: { supported: true, version: "4.16.0+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "8.1.0+" },
                flutter: { supported: true, version: "0.14.0-dev.1" },
                apple: { supported: true, version: "6.3.0+" },
                android: { supported: true, version: "9.10.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, version: "0.2.1+" },
                unreal: { supported: true, version: "0.2.1+" }
            }
        },
        fallbackFonts: {
            title: "Fallback Fonts",
            runtimes: {
                webCanvas: { supported: true, version: "2.37.1+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: false, description: "Not supported" },
                webWebGL2: { supported: true, version: "2.37.1+" },
                reactCanvas: { supported: true, version: "4.28.0+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: false, description: "Not supported" },
                reactWebGL2: { supported: true, version: "4.28.0+" },
                reactNative: { supported: true, version: "0.2.7+" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: false, description: "Not yet supported" },
                apple: { supported: true, version: "6.1.0+" },
                android: { supported: true, version: "9.7.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: false, description: "Not supported" },
                unreal: { supported: false, description: "Not Supported" }
            }
        },
        nestedText: {
            title: "Nested Text (deprecated)",
            runtimes: {
                webCanvas: { supported: true, version: "2.21.0+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.21.0+" },
                webWebGL2: { supported: true, version: "2.11.0+" },
                reactCanvas: { supported: true, version: "4.14.0+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.14.0+" },
                reactWebGL2: { supported: true, version: "4.14.0+" },
                reactNative: { supported: false, description: "Supported in 0.1.4–0.4.x; removed in 0.5.0+" },
                reactNativeLegacy: { supported: true, version: "5.8.2+" },
                flutter: { supported: true, version: "0.13.7+" },
                apple: { supported: true, version: "6.1.0+" },
                android: { supported: true, version: "9.8.0+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, description: "Supported" },
                unreal: { supported: true, version: "0.1.14+" }
            }
        },
        audio: {
            title: "Audio",
            runtimes: {
                webCanvas: { supported: true, version: "2.15.6+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.15.6+" },
                webWebGL2: { supported: true, version: "2.15.6+" },
                reactCanvas: { supported: true, version: "4.9.5+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.9.5+" },
                reactWebGL2: { supported: true, version: "4.9.5+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "7.0.3+" },
                flutter: { supported: true, version: "0.13.4+" },
                apple: { supported: true, version: "5.11.5+" },
                android: { supported: true, version: "9.3.5+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, description: "Supported" },
                unreal: { supported: true, description: "Supported" }
            }
        },
        outOfBandAssets: {
            title: "Out-of-band Assets",
            runtimes: {
                webCanvas: { supported: true, version: "2.7.0+" },
                webCanvasLite: { supported: true, version: "2.7.0+"},
                webWebGL: { supported: true, version: "2.7.0+" },
                webWebGL2: { supported: true, version: "2.11.0+" },
                reactCanvas: { supported: true, version: "4.5.0+" },
                reactCanvasLite: { supported: true, version: "4.5.0+" },
                reactWebGL: { supported: true, version: "4.5.0+" },
                reactWebGL2: { supported: true, version: "4.5.0+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "8.4.0+" },
                flutter: { supported: true, version: "0.12.0+" },
                apple: { supported: true, version: "5.7.0+" },
                android: { supported: true, version: "8.6.1+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, description: "Supported" },
                unreal: { supported: false, description: "Not yet supported" }
            }
        },
        events: {
            title: "Events (deprecated)",
            runtimes: {
                webCanvas: { supported: true, version: "2.4.3+" },
                webCanvasLite: { supported: true, version: "2.4.3+" },
                webWebGL: { supported: true, version: "2.4.3+" },
                webWebGL2: { supported: true, version: "2.11.0+" },
                reactCanvas: { supported: true, version: "4.3.3+" },
                reactCanvasLite: { supported: true, version: "4.3.3+" },
                reactWebGL: { supported: true, version: "4.3.3+" },
                reactWebGL2: { supported: true, version: "4.3.3+" },
                reactNative: { supported: false, description: "Supported in 0.1.4–0.4.x; removed in 0.5.0+" },
                reactNativeLegacy: { supported: true, version: "6.1.0+" },
                flutter: { supported: true, version: "0.11.17+" },
                apple: { supported: true, version: "5.3.1+" },
                android: { supported: false, description: "Deprecated and will be removed in future versions" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, description: "Supported" },
                unreal: { supported: true, description: "Supported" }
            }
        },
        text: {
            title: "Text",
            runtimes: {
                webCanvas: { supported: true, version: "2.1.3+" },
                webCanvasLite: { supported: false, na: true },
                webWebGL: { supported: true, version: "2.1.3+" },
                webWebGL2: { supported: true, version: "2.11.0+" },
                reactCanvas: { supported: true, version: "4.1.3+" },
                reactCanvasLite: { supported: false, na: true },
                reactWebGL: { supported: true, version: "4.1.3+" },
                reactWebGL2: { supported: true, version: "4.1.3+" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: true, version: "6.0.3+" },
                flutter: { supported: true, version: "0.11.14+" },
                apple: { supported: true, version: "5.1.5+" },
                android: { supported: true, version: "8.1.3+" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, description: "Supported" },
                unreal: { supported: true, description: "Supported" }
            }
        },
        cachingARiveFile: {
            title: "Caching a Rive File",
            runtimes: {
                webCanvas: { supported: true, description: "Supported" },
                webCanvasLite: { supported: true, description: "Supported" },
                webWebGL: { supported: true, description: "Supported" },
                webWebGL2: { supported: true, version: "2.11.0+" },
                reactCanvas: { supported: true, description: "Supported" },
                reactCanvasLite: { supported: true, description: "Supported" },
                reactWebGL: { supported: true, description: "Supported" },
                reactWebGL2: { supported: true, description: "Supported" },
                reactNative: { supported: true, version: "0.1.4+" },
                reactNativeLegacy: { supported: false, description: "Not supported" },
                flutter: { supported: true, description: "Supported" },
                apple: { supported: true, description: "Supported" },
                android: { supported: true, description: "Supported" },
                cpp: { supported: true, description: "Supported" },
                unity: { supported: true, description: "Supported" },
                unreal: { supported: false, description: "Not yet supported" }
            }
        }
    }

    // Renders a single version cell. Shared by both table layouts.
    // Set `partial: true` (with a description of the limitation) for features
    // that are supported with caveats; they show a yellow icon instead of a check.
    const renderSupportCell = (support) => {
        if (!support) {
            return <td>Unknown</td>
        }
        const { supported, partial, version, na } = support
        const description = na ? "NA" : support.description
        const icon = partial ? '🟡 ' : supported ? '✅ ' : ''
        if (version) {
            return (
                <td data-numeric="true">
                    {icon}
                    <code>{version.endsWith('+') ? version : `${version}+`}</code>
                    {description && ` (${description})`}
                </td>
            )
        }
        return (
            <td>
                {icon}
                {description}
            </td>
        )
    }

    if (runtime) {
        // `runtime` can be a single key or an array of keys. An array renders one
        // version column per runtime, e.g. runtime={["webWebGL2", "webCanvas"]} title="Web".
        const runtimeKeys = Array.isArray(runtime) ? runtime : [runtime]
        const isMultiRuntime = runtimeKeys.length > 1
        const accordionTitle = title || runtimeTitles[runtimeKeys[0]]
        // Drop the platform prefix in column headers ("Web - Canvas" -> "Canvas")
        const columnTitle = (runtimeKey) => runtimeTitles[runtimeKey].split(' - ').pop()

        return (
            <Accordion title={accordionTitle} defaultOpen={defaultOpen}>
                 {children}
                <div
                    data-table-wrapper="true"
                    className="[--page-padding:20px] overflow-x-auto flex my-[1em] py-[1em] max-w-none [contain:inline-size]"
                >
                    <div
                        className="px-[var(--page-padding)] grow max-w-none table"
                    >
                        <table
                            className="m-0 min-w-full w-full max-w-none [&amp;_td]:min-w-[150px] [&amp;_th]:text-left [&amp;_td[data-numeric]]:tabular-nums"
                        >
                            <thead className="w-full">
                                <tr>
                                    <th className={isMultiRuntime ? undefined : "w-2/3"}>
                                        <strong>Feature</strong>
                                    </th>
                                    {
                                        runtimeKeys.map((runtimeKey) => (
                                            <th className={isMultiRuntime ? undefined : "w-1/3"}>
                                                <strong>{isMultiRuntime ? columnTitle(runtimeKey) : 'Version'}</strong>
                                            </th>
                                        ))
                                    }
                                </tr>
                            </thead>
                            <tbody>

                                {
                                    featuresInOrder.map((featureKey) => {
                                        const currentFeature = features[featureKey]
                                        return (
                                            <tr>
                                                <td>{currentFeature.title}</td>
                                                {runtimeKeys.map((runtimeKey) => renderSupportCell(currentFeature.runtimes[runtimeKey]))}
                                            </tr>
                                        )
                                    })
                                }

                            </tbody>
                        </table>
                    </div>
                </div>
            </Accordion>
        )
    }

    const currentFeature = features[feature]
    const allSupported = Object.entries(currentFeature.runtimes)
        .filter(([runtimeKey, runtimeSupport]) => !legacyRuntimes.includes(runtimeKey) && !runtimeSupport.na)
        .every(([, runtimeSupport]) => runtimeSupport.supported === true && !runtimeSupport.partial)
    const statusEmoji = allSupported ? '✅' : '🟡'
    const titleWithEmoji = `${statusEmoji} ${currentFeature.title}`

    return (
        <Accordion title={titleWithEmoji} defaultOpen={defaultOpen}>
            {children}
            <div
                data-table-wrapper="true"
                className="[--page-padding:20px] overflow-x-auto flex my-[1em] py-[1em] max-w-none [contain:inline-size]"
            >
                <div
                    className="px-[var(--page-padding)] grow max-w-none table"
                >
                    <table
                        className="m-0 min-w-full w-full max-w-none [&amp;_td]:min-w-[150px] [&amp;_th]:text-left [&amp;_td[data-numeric]]:tabular-nums"
                    >
                        <thead className="w-full">
                            <tr>
                                <th className="w-2/3">
                                    <strong>Runtime</strong>
                                </th>
                                <th className="w-1/3">
                                    <strong>Version</strong>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                runtimesInOrder.map((runtimeKey) => {
                                    return (
                                        <tr>
                                            <td>{runtimeTitles[runtimeKey]}</td>
                                            {renderSupportCell(currentFeature.runtimes[runtimeKey])}
                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                </div>
            </div>
        </Accordion>
    )
}
