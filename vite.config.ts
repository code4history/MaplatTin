import { defineConfig } from "vitest/config";
import dts from "vite-plugin-dts";
import { dirname, relative, resolve } from "node:path";
import { existsSync, readFileSync } from "node:fs";
import process from "node:process";
import { addJsExtensions } from "./scripts/dts-import-extensions.ts";

const packageJson = JSON.parse(readFileSync("./package.json", "utf-8"));
const isPackageBuild = process.env.BUILD_MODE === "package";

// Plugin to remove .ts extensions from imports
const removeTsExtensions = () => {
  return {
    name: "remove-ts-extensions",
    transform(code, id) {
      if (id.endsWith(".ts") || id.endsWith(".tsx")) {
        // Replace imports with .ts extensions
        return code.replace(
          /from\s+['"](\.\.\/[^'"]+)\.ts['"]/g,
          'from "$1"'
        );
      }
      return code;
    }
  };
};

const cjsCompatWrapper = () => ({
  name: "cjs-compat-wrapper",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "index.cjs",
      source: [
        '"use strict";',
        'const pkg = require("./maplat_tin.cjs");',
        "const Tin = pkg && pkg.default ? pkg.default : pkg;",
        "module.exports = Tin;",
        "Object.assign(module.exports, pkg);",
        'Object.defineProperty(module.exports, "__esModule", { value: true });',
        "module.exports.default = Tin;"
      ].join("\n")
    });
  }
});

/** src/trig.ts の元になった fdlibm の許諾の表示。minify で消えるので、配布物の先頭に付け直す（残すことが許諾の条件） */
const licenseBanner = () => ({
  name: "license-banner",
  enforce: "post" as const,
  generateBundle(_options: unknown, bundle: Record<string, { type: string; code?: string; moduleIds?: string[] }>) {
    const notice = readFileSync(resolve(__dirname, "src/trig.ts"), "utf-8").match(/^\/\*![\s\S]*?\*\//)?.[0];
    if (!notice) throw new Error("src/trig.ts の先頭に、許諾の表示がありません");
    for (const chunk of Object.values(bundle)) {
      if (chunk.type === "chunk" && chunk.moduleIds?.some((id) => id.endsWith("/src/trig.ts"))) chunk.code = `${notice}\n${chunk.code}`;
    }
  }
});

const shouldExternalize = (id: string) => {
  if (id === "@maplat/transform") return true;
  if (id.startsWith("node:")) return true;
  if (id === "fs" || id === "path" || id === "process") return true;
  return false;
};

export default defineConfig({
  base: isPackageBuild ? "/" : "./",
  build: isPackageBuild
    ? {
      outDir: "dist",
      copyPublicDir: false,
      lib: {
        entry: resolve(__dirname, "src/index.ts"),
        formats: ["es", "umd"],
        name: "tin",
        fileName: (format) => {
          switch (format) {
            case "umd":
              return "maplat_tin.umd.js";
            default:
              return "maplat_tin.js";
          }
        }
      },
      rollupOptions: {
        external: shouldExternalize,
        output: {
          exports: "named",
          globals: { "@maplat/transform": "maplat_transform" }
        }
      }
    }
    : {
      outDir: "dist-demo",
      emptyOutDir: true,
      rollupOptions: {
        input: [resolve(__dirname, "index.html"), resolve(__dirname, "features.html")],
      },
    },
  server: {
    open: "/",
  },
  plugins: [
    removeTsExtensions(),
    licenseBanner(),
    dts({
      outDir: "dist",
      exclude: ["tests", "demo", "node_modules"],
      rollupTypes: false,
      tsconfigPath: "./tsconfig.json",
      logLevel: "silent",
      insertTypesEntry: true,
      staticImport: true,
      beforeWriteFile: (filePath, content) => {
        const sourceDir = resolve(__dirname, "src", relative(resolve(__dirname, "dist"), dirname(filePath)));
        return {
          filePath,
          content: addJsExtensions(content, (specifier) =>
            existsSync(resolve(sourceDir, specifier, "index.ts"))
          )
        };
      }
    }),
    {
      name: "bundle-inspect",
      generateBundle(_, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type === "chunk") {
            const exported =
              "exports" in file && file.exports !== undefined
                ? file.exports
                : (file as any).exportNames;
            console.log("[bundle]", file.fileName, exported);
          }
        }
      }
    }
  ]
});

