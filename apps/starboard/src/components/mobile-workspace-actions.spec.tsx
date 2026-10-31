import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { MobileAddSourceButton, MobileCreateCollectionButton } from "./mobile-workspace-actions";

describe("mobile workspace actions", () => {
	it("keeps Add source available with a screen-reader label on narrow screens", () => {
		const onClick = vi.fn();
		const button = MobileAddSourceButton({ onClick });

		expect(button.props["aria-label"]).toBe("Add source");
		expect(button.props.className).toContain("sm:hidden");
		expect(button.props.onClick).toBe(onClick);
	});

	it("renders a visible collection-creation action", () => {
		const onClick = vi.fn();
		const button = MobileCreateCollectionButton({ onClick });
		const markup = renderToStaticMarkup(button);

		expect(markup).toContain("Create collection");
		expect(button.props.onClick).toBe(onClick);
	});
});
