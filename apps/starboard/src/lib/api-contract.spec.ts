import { describe, expect, it } from "vitest";
import { agentApiCurlExample } from "./api-contract";

describe("agent API curl example", () => {
	it("lets the shell expand the bearer-token variable", () => {
		expect(agentApiCurlExample("https://stars.example")).toBe(
			'curl -H "Authorization: Bearer $STARBOARD_API_TOKEN" \\\n  \'https://stars.example/api/v1/entries?q=panda&sort=most-stars&minStars=100\'',
		);
	});
});
