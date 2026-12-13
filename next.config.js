import { fileURLToPath } from "node:url";
/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

/** @type {import("next").NextConfig} */
const config = {
	reactCompiler: true,
	cacheComponents: true,
	partialPrefetching: true,
	// Keep next-intl rewrites on the same origin when bound to 127.0.0.1.
	skipProxyUrlNormalize: true,
	transpilePackages: ["next-mdx-remote"],

	// SEO and Performance optimizations
	experimental: {
		webpackMemoryOptimizations: false,
		turbopackFileSystemCacheForBuild: true,
		optimizePackageImports: ["motion", "lucide-react"],
	},

	// Image optimization
	images: {
		formats: ["image/webp", "image/avif"],
		deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
		qualities: [75, 100],
	},

	turbopack: {
		root: projectRoot,
	},

	// Headers for better SEO
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "X-Frame-Options",
						value: "SAMEORIGIN",
					},
					{
						key: "X-XSS-Protection",
						value: "1; mode=block",
					},
					{
						key: "Referrer-Policy",
						value: "origin-when-cross-origin",
					},
				],
			},
		];
	},

	// Redirects for SEO
	async redirects() {
		return [
			{
				source: "/home",
				destination: "/",
				permanent: true,
			},

			{
				source:
					"/work/:slug(daariatrans|kukaracha|vaparshop|horny-place|smoky-market-loyalty-miniapp|plonq-ai-search|flower-mini-app|smbro|arch-taplink|price-tag-printer|psp-book-reader|schrute-farm|sleepoff|spritefusion-pixel-snapper)",
				destination: "/:slug",
				permanent: true,
			},
			{
				source:
					"/ru/work/:slug(daariatrans|kukaracha|vaparshop|horny-place|smoky-market-loyalty-miniapp|plonq-ai-search|flower-mini-app|smbro|arch-taplink|price-tag-printer|psp-book-reader|schrute-farm|sleepoff|spritefusion-pixel-snapper)",
				destination: "/ru/:slug",
				permanent: true,
			},
		];
	},

	async rewrites() {
		return [
			{
				source: "/components/:slug.mdx",
				destination: "/api/component-docs/:slug",
			},
			{
				source: "/ru/components/:slug.mdx",
				destination: "/api/component-docs/:slug",
			},
		];
	},
};

export default config;
