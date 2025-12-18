import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RotateCcwIcon } from "lucide-react";
import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";

export default function Error() {
	const error = useRouteError();
	const message = isRouteErrorResponse(error)
		? `${error.status} - ${error.statusText}`
		: "Unknown error";

	useEffect(() => console.error(message), [message]);

	return (
		<div className="min-h-screen flex items-center justify-center px-4">
			<Card className="max-w-md w-full text-center p-8 space-y-6">
				<h1 className="text-6xl font-extrabold text-destructive">خطأ</h1>
				<h2 className="text-2xl font-bold">حدث خطأ غير متوقع</h2>
				<p className="text-muted-foreground">
					حدثت مشكلة أثناء تحميل البيانات، يرجى المحاولة مرة أخرى.
				</p>

				<Button
					onClick={() => window.location.reload()}
					className="gap-2 cursor-pointer"
				>
					<RotateCcwIcon className="size-5" />
					إعادة المحاولة
				</Button>
			</Card>
		</div>
	);
}
