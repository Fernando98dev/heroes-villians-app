import { Badge } from '@/components/ui/badge';
import { Users, Heart, Zap } from 'lucide-react';
import { HeroStatCard } from './HeroStatCard';
import { useHeroesSummary } from '../hooks/useHeroesSummary';
import { FavoriteHeroeContext } from '../context/FavoriteHeroeContext';
import { use } from 'react';

export const HeroStats = () => {

  const { data: summary } = useHeroesSummary();
  const { favoriteCount } = use(FavoriteHeroeContext);

  if (!summary) return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 opacity-50">
      {[...Array(4)].map((_, i) => (
        <HeroStatCard key={i} title="..." icon={<div className="h-4 w-4 bg-gray-200 animate-pulse rounded" />}>
          <div className="h-8 w-16 bg-gray-200 animate-pulse rounded mb-2" />
          <div className="h-4 w-24 bg-gray-100 animate-pulse rounded" />
        </HeroStatCard>
      ))}
    </div>
  );

  if (!summary) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <HeroStatCard
        title="Total de personajes"
        icon={<Users className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-2xl font-bold">{summary.totalHeroes}</div>
        <div className="flex gap-1 mt-2">
          <Badge variant="secondary" className="text-xs">
            {summary?.heroCount} Heroes
          </Badge>
          <Badge variant="destructive" className="text-xs">
            {summary?.villainCount} Villains
          </Badge>
        </div>
      </HeroStatCard>

      <HeroStatCard
        title="Favoritos"
        icon={<Heart className="h-4 w-4 text-muted-foreground" />}
      >
        {/* TODO: tenemos que calcular este valor */}
        <div className="text-2xl font-bold text-red-600">{favoriteCount}</div>
        <p className="text-xs text-muted-foreground">{summary.totalHeroes > 0 ? (favoriteCount / summary.totalHeroes * 100).toFixed(2) : 0}% of total</p>
      </HeroStatCard>

      <HeroStatCard
        title="Fuerte"
        icon={<Zap className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-lg font-bold">{summary?.strongestHero?.alias || 'N/A'}</div>
        <p className="text-xs text-muted-foreground">
          Strength: {summary?.strongestHero?.strength || 0}
        </p>
      </HeroStatCard>

      <HeroStatCard
        title="Inteligente"
        icon={<Heart className="h-4 w-4 text-muted-foreground" />}
      >
        <div className="text-lg font-bold">{summary?.smartestHero?.alias || 'N/A'}</div>
        <p className="text-xs text-muted-foreground">
          Intelligence: {summary?.smartestHero?.intelligence || 0}/10
        </p>
      </HeroStatCard>
    </div>
  );
};