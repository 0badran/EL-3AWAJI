import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { useSearchParams } from "react-router";

interface PaginationProps {
	totalPages: number;
}

export function Pagination({ totalPages }: PaginationProps) {
	const [searchParams, setSearchParams] = useSearchParams();
	const currentPage = Number(searchParams.get("page")) || 1;

	const changePage = (p: number) => {
		setSearchParams({ page: p.toString() });
	};

	useEffect(() => {
		if (currentPage > totalPages) {
			changePage(totalPages);
		}
		if (currentPage < 1) {
			changePage(1);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [currentPage]);

	if (!totalPages || totalPages === 1) return null;

	const getDisplayedPages = () => {
		const pages: (number | "...")[] = [];

		if (totalPages <= 7) {
			// Few → Show all pages in full
			for (let i = 1; i <= totalPages; i++) pages.push(i);
		} else {
			// Many → used ellipsis

			// First page
			pages.push(1);

			if (currentPage > 3) {
				pages.push("...");
			}

			// Middle Pages
			const start = Math.max(2, currentPage - 1);
			const end = Math.min(totalPages - 1, currentPage + 1);

			for (let i = start; i <= end; i++) {
				pages.push(i);
			}

			if (currentPage < totalPages - 2) {
				pages.push("...");
			}

			// Last page
			pages.push(totalPages);
		}

		return pages;
	};

	const pages = getDisplayedPages();

	return (
		<div className="mt-10 flex items-center justify-center gap-3">
			{/* Previous */}
			<Button
				variant="ghost"
				onClick={() => changePage(currentPage - 1)}
				disabled={currentPage === 1}
				className="size-10 rounded-full p-0"
			>
				<ChevronRight className="h-4 w-4 ltr:rotate-180" />
			</Button>

			{/* Page Numbers with Ellipsis */}
			{pages.map((page, idx) =>
				page === "..." ? (
					<span key={idx} className="px-2">
						...
					</span>
				) : (
					<Button
						key={idx}
						onClick={() => changePage(page)}
						variant={page === currentPage ? "default" : "ghost"}
					>
						{page}
					</Button>
				)
			)}

			{/* Next */}
			<Button
				variant="ghost"
				onClick={() => changePage(currentPage + 1)}
				disabled={currentPage === totalPages}
				className="size-10 rounded-full p-0"
			>
				<ChevronLeft className="h-4 w-4 ltr:rotate-180" />
			</Button>
		</div>
	);
}
