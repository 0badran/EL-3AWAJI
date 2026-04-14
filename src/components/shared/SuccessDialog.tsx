import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router";

type SuccessDialogProps = {
	title: string;
	desc: string;
	trigger?: React.ReactNode;
	defaultOpen?: boolean;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
};

export function SuccessDialog({
	title,
	desc,
	trigger,
	defaultOpen,
	open,
	onOpenChange,
}: SuccessDialogProps) {
	return (
		<Dialog defaultOpen={defaultOpen} open={open} onOpenChange={onOpenChange}>
			{trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}

			<DialogContent dir="rtl" className="max-w-xl rounded-[28px] px-0 py-0">
				<div className="px-8 py-10 text-center">
					{/* Icon */}
					<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100/70">
						<div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600">
							<Check className="h-5 w-5 text-white" strokeWidth={3} />
						</div>
					</div>

					{/* Title */}
					<h2 className="mb-3 text-2xl font-extrabold leading-snug text-foreground whitespace-pre-line">
						{title}
					</h2>

					{/* Description */}
					<p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-muted-foreground">
						{desc}
					</p>

					{/* CTA (closes dialog) */}
					<DialogClose asChild>
						<Button
							asChild
							className="p-4 w-full lg:h-12 bg-gradient rounded-full text-base font-semibold"
						>
							<Link to="/">
								الانتقال للرئيسية
								<ArrowLeft className="h-5 w-5" />
							</Link>
						</Button>
					</DialogClose>
				</div>
			</DialogContent>
		</Dialog>
	);
}
