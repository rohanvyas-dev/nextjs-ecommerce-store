'use client';
import { Input } from '../ui/input';
import { useSearchParams, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { useState, useEffect } from 'react';
import { LuSearch } from 'react-icons/lu';

function NavSearch() {
  const searchParams = useSearchParams();
  const {replace} = useRouter();
  const [search,setSearch] = useState(searchParams.get('search')?.toString() || '');
  const handleSearch =useDebouncedCallback((value:string)=>{
    const params = new URLSearchParams(searchParams);
    if(value){
      params.set('search',value);
    }else{
      params.delete('search');
    }
    replace(`/products?${params.toString()}`);
  },500);

  useEffect(()=>{
    if(!searchParams.get('search')){
      setSearch('');
    }
  },[searchParams.get('search')]);

  return (
    <div className="relative">
      <LuSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
      <Input 
        type="search" 
        placeholder="Search products..." 
        className="pl-10 pr-4 w-full md:w-80 transition-all duration-300 focus:ring-2 focus:ring-primary/20 border-2"
        value={search}
        onChange={(e)=>{
          setSearch(e.target.value);
          handleSearch(e.target.value);
        }}
      />
    </div>
  )
}

export default NavSearch