import { Skeleton } from "@/components/ui/skeleton";

export default function OccasionCardSkeleton() {
	return (
		<div className="animate-pulse bg-accent rounded-lg border p-6">
			{/* Image */}
			<Skeleton className="w-full aspect-square mb-4 rounded-lg" />

			{/* Info Row */}
			<div className="flex items-center gap-3 mb-3">
				<Skeleton className="h-3 w-20 rounded" />
				<Skeleton className="h-3 w-16 rounded" />
			</div>

			{/* Title */}
			<Skeleton className="h-5 w-3/4 rounded mb-2" />

			{/* Description */}
			<Skeleton className="h-4 w-full rounded" />
		</div>
	);
}
