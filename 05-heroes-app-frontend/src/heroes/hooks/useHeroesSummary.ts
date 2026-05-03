import { useQuery } from "@tanstack/react-query";
import { getSummaryAction } from "../actions/get-summary-actions";

export const useHeroesSummary = () => {
    const { data } = useQuery({
        queryKey: ['summary-information'],
        queryFn: getSummaryAction,
        staleTime: 1000 * 60 * 5, // 5 minutos
    });

    return {
        data
    }
}