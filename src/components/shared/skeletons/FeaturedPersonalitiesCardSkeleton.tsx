import { Skeleton } from "@/components/ui/skeleton";

export default function FeaturedPersonalitiesCardSkeleton() {
	return (
		<div className="flex border animate-pulse rounded-4xl p-6 flex-col items-center">
			{/* Image */}
			<Skeleton className="size-37 rounded-4xl mb-6" />

			{/* Title */}
			<Skeleton className="h-7 w-3/4 mb-6 rounded" />

			{/* Button */}
			<Skeleton className="h-10 w-24 rounded-full" />
		</div>
	);
}
