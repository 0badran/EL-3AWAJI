export type ApiResponse<T> = {
	data: T;
	message: string;
	pagination: Pagination;
	status: "success" | "error";
	errors?: string;
};

export type Pagination = {
	current_page: number;
	per_page: number;
	total: number;
	last_page: number;
	from: number | null;
	to: number | null;
	has_more_pages: boolean;
	next_page_url: string | null;
	prev_page_url: string | null;
};

export interface Gallery {
	title: string;
	description: string;
	image: string;
}

export interface DataItem {
	id: number;
	title: string;
	words: string;
	date: string;
	since: string;
	image: string;
	type: string;
	images?: string[];
}

export interface HomeData {
	gallery: Gallery[];
	latest_family_news: { data: DataItem[]; pagination: Pagination };
}

export type NewsData = HomeData;

export interface DocumentItem {
	id: number;
	name: string;
	description: string;
	date: string;
	image: string;
}

export interface FeaturedPersonaltiesCard {
	id: number;
	fullNameTitle: string;
	photo: string;
}
export interface FeaturedPersonaltiesItem {
	id: number;
	name: string;
	title: string;
	family_name: string;
	bio: string;
	photo: string;
	description: string; // HTML string
	applicant_id: number;
	created_at: string; // ISO datetime
	updated_at: string; // ISO datetime
	status: number;
	fullNameTitle: string;
	date: string;
	since: string;
}
