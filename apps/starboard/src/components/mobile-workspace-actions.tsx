import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type MobileWorkspaceActionProps = {
	onClick: () => void;
};

export const MobileAddSourceButton = ({ onClick }: MobileWorkspaceActionProps) => (
	<Button variant="outline" size="icon" className="size-9 sm:hidden" aria-label="Add source" onClick={onClick}>
		<Plus className="size-4" />
	</Button>
);

export const MobileCreateCollectionButton = ({ onClick }: MobileWorkspaceActionProps) => (
	<Button size="sm" variant="outline" onClick={onClick}>
		<Plus className="size-4" /> Create collection
	</Button>
);
