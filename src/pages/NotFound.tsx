import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HomeIcon } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
	return (
		<div className="min-h-screen flex items-center justify-center px-4">
			<Card className="max-w-md w-full text-center p-8 space-y-6">
				<h1 className="text-7xl font-extrabold">404</h1>
				<h2 className="text-2xl font-bold">الصفحة غير موجودة</h2>
				<p className="text-muted-foreground">
					عذرًا، الصفحة التي تحاول الوصول إليها غير متوفرة.
				</p>

				<Link to="/">
					<Button className="gap-2">
						<HomeIcon className="size-5" />
						العودة للرئيسية
					</Button>
				</Link>
			</Card>
		</div>
	);
}
