import { use, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { CustomPagination } from '@/components/custom/CustomPagination';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';

import { useHeroesSummary } from '../../hooks/useHeroesSummary';
import { usePaginatedHeroes } from '../../hooks/usePaginatedHeroes';
import { FavoriteHeroeContext } from '@/heroes/context/FavoriteHeroeContext';

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get('tab') ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6';
  const category = searchParams.get('category') ?? 'all';

  const selectedTab = useMemo(() => {
    const validTabs = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab]);

  const { data: heroesResponse, isLoading, isError } = usePaginatedHeroes(+page, +limit, category);
  const { data: summary } = useHeroesSummary();
  const { favoriteCount, favorites } = use(FavoriteHeroeContext);

  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron
          title="Universo de SuperHéroes"
          description="Descubre, explora y administra super héroes y villanos"
        />

        <CustomBreadcrumbs currentPage="Super Héroes" />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs
          value={selectedTab}
          onValueChange={(value) => {
            setSearchParams((prev) => {
              prev.set('tab', value);
              if (value === 'all') {
                prev.set('category', 'all');
              } else if (value === 'heroes') {
                prev.set('category', 'hero');
              } else if (value === 'villains') {
                prev.set('category', 'villain');
              }
              prev.set('page', '1');
              return prev;
            });
          }}
          className="mb-8"
        >
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">
              All Characters ({summary?.totalHeroes})
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center gap-2">
              Favorites ({favoriteCount})
            </TabsTrigger>
            <TabsTrigger value="heroes">
              Heroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger value="villains">
              Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <h1 className="text-2xl font-bold text-blue-600">Cargando héroes...</h1>
            </div>
          ) : isError ? (
            <div className="flex justify-center items-center h-64">
              <h1 className="text-2xl font-bold text-red-500">Error al cargar los héroes</h1>
            </div>
          ) : (
            <>
              <TabsContent value="all">
                {/* Mostrar todos los personajes */}
                <HeroGrid heroes={heroesResponse?.heroes ?? []} />
              </TabsContent>
              <TabsContent value="favorites">
                {/* Mostrar todos los personajes favoritos */}
                <HeroGrid heroes={favorites} />
                {/* <HeroGrid heroes={heroesResponse?.heroes ?? []} /> */}
              </TabsContent>
              <TabsContent value="heroes">
                {/* Mostrar todos los héroes */}
                <h1>Héroes</h1>
                <HeroGrid heroes={heroesResponse?.heroes ?? []} />
              </TabsContent>
              <TabsContent value="villains">
                {/* Mostrar todos los Villanos */}
                <h1>Villanos</h1>
                <HeroGrid heroes={heroesResponse?.heroes ?? []} />
              </TabsContent>
            </>
          )}
        </Tabs>

        {/* Pagination */}
        {
          selectedTab !== "favorites" && (
            <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
          )
        }

      </>
    </>
  );
};