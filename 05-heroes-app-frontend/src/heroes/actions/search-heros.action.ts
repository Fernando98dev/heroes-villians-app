import { heroApi } from '../api/hero.api';
import type { Hero } from '../types/hero.interface';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface Options {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string;
}

export const searchHerosAction = async (options: Options) => {
    const params: Record<string, any> = {};

    // Only add non-empty parameters
    if (options.name?.trim()) params.name = options.name.trim();
    if (options.team?.trim()) params.team = options.team.trim();
    if (options.category?.trim()) params.category = options.category.trim();
    if (options.universe?.trim()) params.universe = options.universe.trim();
    if (options.status?.trim()) params.status = options.status.trim();
    
    // Handle strength specifically as it must be a number if present
    if (options.strength !== undefined && options.strength !== null && options.strength !== '') {
        const strengthNum = Number(options.strength);
        if (!isNaN(strengthNum)) {
            params.strength = strengthNum;
        }
    }

    // If no parameters are provided, return an empty array without calling the API
    if (Object.keys(params).length === 0) {
        return [];
    }

    try {
        const { data } = await heroApi.get<Hero[]>('/search', { params });
        
        return data.map((hero) => ({
            ...hero,
            image: `${BASE_URL}/images/${hero.image}`,
        }));
    } catch (error) {
        console.error('Error searching heroes:', error);
        throw error;
    }
}
