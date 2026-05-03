import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from './ui/SearchControls';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';
import { useSearchHeroes } from '@/heroes/hooks/useSearchHeroes';
import { useSearchParams } from 'react-router';
import { HeroGrid } from '../../components/HeroGrid';
import type { Hero } from '@/heroes/types/hero.interface';


export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name') ?? '';
  const team = searchParams.get('team') ?? '';
  const category = searchParams.get('category') ?? '';
  const universe = searchParams.get('universe') ?? '';
  const status = searchParams.get('status') ?? '';
  const strength = searchParams.get('strength') ?? '';

  const { data: HeroesResponse = [], isLoading, isError } = useSearchHeroes({
    name,
    team,
    category,
    universe,
    status,
    strength,
  });
  const heroes: Hero[] = HeroesResponse || [];
  return (
    <>
      <CustomJumbotron
        title="Búsqueda de SuperHéroes"
        description="Descubre, explora y administra super héroes y villanos"
      />

      <CustomBreadcrumbs
        currentPage="Buscador de héroes"
      // breadcrumbs={[
      //   { label: 'Home1', to: '/' },
      //   { label: 'Home2', to: '/' },
      //   { label: 'Home3', to: '/' },
      // ]}
      />

      {/* Stats Dashboard */}
      <HeroStats />

      {/* Filter and search */}
      <SearchControls />

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <h1 className="text-2xl font-bold text-blue-600">Buscando héroes...</h1>
        </div>
      ) : isError ? (
        <div className="flex justify-center items-center h-64">
          <h1 className="text-2xl font-bold text-red-500">Error en la búsqueda</h1>
        </div>
      ) : heroes.length > 0 ? (
        <HeroGrid heroes={heroes} />
      ) : (
        (name || team || category || universe || status || strength) && (
          <div className="flex justify-center items-center h-64 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-500">No se encontraron personajes</h1>
              <p className="text-gray-400">Prueba con otros filtros o términos de búsqueda</p>
            </div>
          </div>
        )
      )}

    </>
  );
};

export default SearchPage;
