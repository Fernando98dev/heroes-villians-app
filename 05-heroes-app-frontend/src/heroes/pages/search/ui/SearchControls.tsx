import { useRef } from 'react';
import { useSearchParams } from 'react-router';

import { Search, Filter, SortAsc, Grid, Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from '@/components/ui/accordion';

export const SearchControls = () => {
  // const [query, setQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);

  const activeAccordion = searchParams.get('active-accordion') ?? '';
  const selectedStrength = Number(searchParams.get('strength') ?? '0');

  const setQueryParams = (name: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(name, value);
    } else {
      newParams.delete(name);
    }
    // Reiniciar a la página 1 cuando cambian los filtros
    newParams.delete('page');
    setSearchParams(newParams);
  };

  const handleSearch = () => {
    const value = inputRef.current?.value ?? '';
    setQueryParams('name', value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              ref={inputRef}
              placeholder="Search heroes, villains, powers, teams..."
              className="pl-12 h-12 text-lg bg-white"
              onKeyDown={handleKeyDown}
              defaultValue={searchParams.get('name') ?? ''}
            />
          </div>
          <Button className="h-12 px-6" onClick={handleSearch}>
            Search
          </Button>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button
            variant={
              activeAccordion === 'advance-filters' ? 'default' : 'outline'
            }
            className="h-12"
            onClick={() => {
              if (activeAccordion === 'advance-filters') {
                setQueryParams('active-accordion', '');
                // setSearchParams((prev) => {
                //   prev.delete('active-accordion');
                //   return prev;
                // });
                return;
              }

              setQueryParams('active-accordion', 'advance-filters');
            }}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>

          <Button variant="outline" className="h-12">
            <SortAsc className="h-4 w-4 mr-2" />
            Sort by Name
          </Button>

          <Button variant="outline" className="h-12">
            <Grid className="h-4 w-4" />
          </Button>

          <Button className="h-12">
            <Plus className="h-4 w-4 mr-2" />
            Add Character
          </Button>
        </div>
      </div>

      {/* Advanced Filters */}
      <Accordion type="single" collapsible value={activeAccordion}>
        <AccordionItem value="advance-filters">
          {/* <AccordionTrigger>Filtros avanzados</AccordionTrigger> */}
          <AccordionContent>
            <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Advanced Filters</h3>
                <Button variant="ghost" onClick={() => setSearchParams({})}>Clear All</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Team</label>
                  <Input
                    placeholder="All teams"
                    defaultValue={searchParams.get('team') ?? ''}
                    onChange={(e) => setQueryParams('team', e.target.value)}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <select
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={searchParams.get('category') ?? ''}
                    onChange={(e) => setQueryParams('category', e.target.value)}
                  >
                    <option value="">All categories</option>
                    <option value="hero">Hero</option>
                    <option value="villain">Villain</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Universe</label>
                  <select
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={searchParams.get('universe') ?? ''}
                    onChange={(e) => setQueryParams('universe', e.target.value)}
                  >
                    <option value="">All universes</option>
                    <option value="dc">DC</option>
                    <option value="marvel">Marvel</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <select
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={searchParams.get('status') ?? ''}
                    onChange={(e) => setQueryParams('status', e.target.value)}
                  >
                    <option value="">All statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium">
                  Minimum Strength: {selectedStrength}/10
                </label>
                <Slider
                  defaultValue={[selectedStrength]}
                  onValueChange={(value) =>
                    setQueryParams('strength', value[0].toString())
                  }
                  max={10}
                  step={1}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  );
};