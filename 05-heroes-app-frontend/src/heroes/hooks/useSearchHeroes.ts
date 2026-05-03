import { useQuery } from "@tanstack/react-query";
import { searchHerosAction } from "../actions/search-heros.action";

interface Options {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string;
}

export const useSearchHeroes = ({ name, team, category, universe, status, strength }: Options) => {
    const data = useQuery({
        queryKey: ['search', { name, team, category, universe, status, strength }],
        queryFn: () => searchHerosAction({ name, team, category, universe, status, strength }),
        staleTime: 10 * 60 * 1000, // 10 minutes
    });
    return {
        ...data,
    }
};
