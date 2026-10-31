import * as Alchemy from "alchemy";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Effect from "effect/Effect";
import * as Config from "effect/Config";
import * as Redacted from "effect/Redacted";

export default Alchemy.Stack(
	"StarboardDemo",
	{
		providers: Cloudflare.providers(),
		state: Cloudflare.state(),
	},
	Effect.gen(function* () {
		const optional = <A>(config: Config.Config<A>, fallback: A) => config.pipe(Effect.orElseSucceed(() => fallback));
		const database = yield* Cloudflare.D1.Database("StarboardDb", {
			jurisdiction: "eu",
			primaryLocationHint: "weur",
			migrations: "./migrations",
		});
		const site = yield* Cloudflare.Website.StaticSite("StarboardDemo", {
			domain: "stars.astahmer.dev",
			cwd: "../starboard",
			command: "pnpm build",
			outdir: "dist",
			main: "./src/index.ts",
			compatibility: {
				flags: ["assets_navigation_has_no_effect"],
			},
			env: {
				DB: database,
				APP_URL: yield* optional(Config.String("APP_URL"), ""),
				WEB_APP_URL: yield* optional(Config.String("WEB_APP_URL"), ""),
				SESSION_SECRET: yield* optional(Config.Redacted("SESSION_SECRET"), Redacted.make("")),
				GITHUB_CLIENT_ID: yield* optional(Config.String("GITHUB_CLIENT_ID"), ""),
				GITHUB_CLIENT_SECRET: yield* optional(Config.Redacted("GITHUB_CLIENT_SECRET"), Redacted.make("")),
				GITHUB_API_URL: yield* optional(Config.String("GITHUB_API_URL"), ""),
				TANGLED_BOBBIN_URL: yield* optional(Config.String("TANGLED_BOBBIN_URL"), ""),
				TANGLED_RESOLVER_URL: yield* optional(Config.String("TANGLED_RESOLVER_URL"), ""),
				TANGLED_CLIENT_ID: yield* optional(Config.String("TANGLED_CLIENT_ID"), ""),
				TANGLED_AUTHORIZATION_URL: yield* optional(Config.String("TANGLED_AUTHORIZATION_URL"), ""),
				TANGLED_TOKEN_URL: yield* optional(Config.String("TANGLED_TOKEN_URL"), ""),
				TANGLED_SCOPE: yield* optional(Config.String("TANGLED_SCOPE"), ""),
				TANGLED_CLIENT_SECRET: yield* optional(Config.Redacted("TANGLED_CLIENT_SECRET"), Redacted.make("")),
				EMBEDDING_API_URL: yield* optional(Config.String("EMBEDDING_API_URL"), ""),
				EMBEDDING_API_KEY: yield* optional(Config.Redacted("EMBEDDING_API_KEY"), Redacted.make("")),
				EMBEDDING_MODEL: yield* optional(Config.String("EMBEDDING_MODEL"), ""),
				LLM_API_URL: yield* optional(Config.String("LLM_API_URL"), ""),
				LLM_API_KEY: yield* optional(Config.Redacted("LLM_API_KEY"), Redacted.make("")),
				LLM_MODEL: yield* optional(Config.String("LLM_MODEL"), ""),
				AUTOMATION_SIGNING_SECRET: yield* optional(Config.Redacted("AUTOMATION_SIGNING_SECRET"), Redacted.make("")),
			},
			crons: ["*/15 * * * *"],
			assets: {
				runWorkerFirst: ["/api/*", "/mcp", "/mcp/*"],
				notFoundHandling: "single-page-application",
			},
		});

		return { url: site.url };
	}),
);
