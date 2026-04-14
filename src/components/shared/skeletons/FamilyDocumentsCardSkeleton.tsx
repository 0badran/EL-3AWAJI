import { Skeleton } from "@/components/ui/skeleton";

export default function FamilyDocumentsCardSkeleton() {
	return (
		<div className="border animate-pulse rounded-4xl p-6 space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<Skeleton className="size-15 rounded-2xl" />
				<Skeleton className="h-3 w-20 rounded" />
			</div>

			{/* Content */}
			<div className="space-y-4">
				<Skeleton className="h-7 w-3/4 rounded" />
				<Skeleton className="h-4 w-full rounded" />
				<Skeleton className="h-4 w-5/6 rounded" />
			</div>

			{/* Footer (Download Button) */}
			<Skeleton className="h-10 w-32 rounded-full" />
		</div>
	);
}
