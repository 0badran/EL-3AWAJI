import fetchHelper from "@/helpers/fetch-helper";
import type { ApiResponse } from "@/types";
import { useState, useEffect, useCallback } from "react";

interface UseAppFetchProps {
	route: string;
	body?: BodyInit;
	headers?: Record<string, string>;
	method?: Request["method"];
	isFile?: boolean;
}

export default function useAppFetch<T>({
	route,
	body,
	headers,
	method,
	isFile = false,
}: UseAppFetchProps) {
	const [data, setData] = useState<ApiResponse<T> | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [isError, setIsError] = useState(false);

	const fetchData = useCallback(async () => {
		setIsLoading(true);
		setIsError(false);

		try {
			const result = await fetchHelper({
				route,
				body,
				headers,
				method,
				isFile,
			});
			setData(result as ApiResponse<T>);
		} catch (err) {
			setIsError(true);
			setData(err as ApiResponse<T>);
		} finally {
			setIsLoading(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [route]);

	useEffect(() => {
		fetchData();
	}, [fetchData]);

	return { data, isLoading, isError, refetch: fetchData };
}
