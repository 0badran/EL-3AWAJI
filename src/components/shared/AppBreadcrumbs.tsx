import { CircleArrowLeftIcon } from "lucide-react";

import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from "react-router";
import { Fragment } from "react/jsx-runtime";
import { cn } from "@/lib/utils";

export function AppBreadcrumb({
	items,
}: {
	items: { label: string; href: string }[];
}) {
	return (
		<Breadcrumb data-aos="fade-down" data-aos-duration="1000">
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink asChild>
						<Link to="/">الرئيسيـة</Link>
					</BreadcrumbLink>
				</BreadcrumbItem>
				{items.map((item, i) => (
					<Fragment key={i}>
						<BreadcrumbSeparator>
							<CircleArrowLeftIcon
								className={cn("size-3", items.length - 1 === i && "text-black")}
							/>
						</BreadcrumbSeparator>
						<BreadcrumbItem>
							<BreadcrumbLink asChild>
								<Link
									to={item.href}
									className={cn(
										"text-xs font-medium",
										items.length - 1 === i && "text-black"
									)}
								>
									{item.label}
								</Link>
							</BreadcrumbLink>
						</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}
