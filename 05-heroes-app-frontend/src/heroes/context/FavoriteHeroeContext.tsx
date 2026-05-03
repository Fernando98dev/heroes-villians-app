import { createContext, useEffect, useState } from "react";
import type { Hero } from "../types/hero.interface";
import type { PropsWithChildren } from 'react';

interface FavoriteHeroeContext {
    favorites: Hero[];
    favoriteCount: number;
    toggleFavorite: (favorite: Hero) => void;
    isFavorite: (hero: Hero) => boolean;
}
export const FavoriteHeroeContext = createContext({} as FavoriteHeroeContext);

const getFavoritesFromLocalStorage = (): Hero[] => {
    const favorites = localStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];

}

export const FavoriteHeroeProvider = ({ children }: PropsWithChildren) => {
    const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());
    const toggleFavorite = (hero: Hero) => {
        const heroExists = favorites.some((fav) => fav.id === hero.id);
        if (heroExists) {
            setFavorites(favorites.filter((fav) => fav.id !== hero.id));
            return;

        }
        else {
            setFavorites([...favorites, hero]);
        }
    };

    const isFavorite = (hero: Hero): boolean =>
        favorites.some((fav) => fav.id === hero.id);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])
    return (
        <FavoriteHeroeContext value={{
            favorites: favorites,
            favoriteCount: favorites.length,
            toggleFavorite: toggleFavorite,
            isFavorite: isFavorite,
        }}>{children}</FavoriteHeroeContext>

    )
}
