const requiredVariables = ["APP_URL", "WEB_APP_URL", "GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET", "SESSION_SECRET"];

const valueOf = (name) => process.env[name]?.trim() ?? "";

const missing = requiredVariables.filter((name) => !valueOf(name));
const invalidUrls = ["APP_URL", "WEB_APP_URL"].filter((name) => {
	const value = valueOf(name);
	if (!value) return false;
	try {
		new URL(value);
		return false;
	} catch {
		return true;
	}
});

if (missing.length === 0 && invalidUrls.length === 0) process.exit(0);

if (missing.length > 0) console.error(`Missing required deploy configuration: ${missing.join(", ")}`);
if (invalidUrls.length > 0) console.error(`Invalid URL configuration: ${invalidUrls.join(", ")}`);
console.error("Deploy with the values injected, for example: secret run -- pnpm site:deploy");
process.exit(1);
