"use client";
import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCarsFilters, type CarsFilters, type CarsParams } from "@/lib/api";
import { useCars } from "@/hooks/useCars";
import CatalogFilters from "@/components/CatalogFilters/CatalogFilters";
import CarCard from "@/components/CarCard/CarCard";
import Loader from "@/components/Loader/Loader";
import NoCars from "@/components/NoCars/NoCars";
import styles from "./Catalog.module.css";
type ActiveFilters = Omit<CarsParams,"page"|"perPage">;
function normalizeFilters(filters:ActiveFilters):ActiveFilters {
  return Object.fromEntries(Object.entries(filters).filter(([,value])=>value!==undefined&&value!=="")) as ActiveFilters;
}
export default function Catalog() {
  const queryClient=useQueryClient();
  const [filters,setFilters]=useState<ActiveFilters>({});
  const [formKey,setFormKey]=useState(0);
  const filterQuery=useQuery<CarsFilters>({queryKey:["car-filters"],queryFn:getCarsFilters,staleTime:30*60*1000});
  const carsQuery=useCars(filters);
  const cars=useMemo(()=>carsQuery.data?.pages.flatMap(page=>page.cars)??[],[carsQuery.data]);
  const totalCars=carsQuery.data?.pages[0]?.totalCars;
  function applyFilters(next:ActiveFilters) {
    const normalized=normalizeFilters(next);
    queryClient.removeQueries({queryKey:["cars",normalized],exact:true});
    setFilters(normalized);
  }
  function resetFilters(){applyFilters({});setFormKey(key=>key+1);}
  return <div className={styles.catalog}>
    <header className={styles.heading}><span className={styles.eyebrow}>Find your next ride</span><h1>Car catalog</h1><p>Choose a vehicle that fits your plans and enjoy the journey.</p></header>
    {filterQuery.isPending&&<p className={styles.status}>Preparing filters...</p>}
    {filterQuery.isError&&<p className={styles.error} role="alert">Filter options could not be loaded. Please refresh the page.</p>}
    {filterQuery.data&&<CatalogFilters key={formKey} options={filterQuery.data} onApply={applyFilters} onReset={resetFilters}/>}
    <section className={styles.results} aria-label="Available cars">
      <div className={styles.resultsHeader}><h2>Available vehicles</h2>{typeof totalCars==="number"&&<span>{totalCars.toLocaleString("en-US")} cars</span>}</div>
      {cars.length>0&&<ul className={styles.grid} aria-busy={carsQuery.isFetching}>{cars.map((car,index)=><CarCard key={car.id} car={car} isAboveTheFold={index<4}/>)}</ul>}
      {!carsQuery.isPending&&!carsQuery.isError&&cars.length===0&&<NoCars onReset={resetFilters}/>}
      {carsQuery.isError&&<div className={styles.queryError} role="alert"><p>We could not load the vehicles.</p><button type="button" onClick={()=>carsQuery.refetch()}>Try again</button></div>}
      {carsQuery.hasNextPage&&<div className={styles.more}><button type="button" onClick={()=>carsQuery.fetchNextPage()} disabled={carsQuery.isFetchingNextPage}>{carsQuery.isFetchingNextPage?"Loading...":"Load more cars"}</button></div>}
      {carsQuery.isFetching&&!carsQuery.isFetchingNextPage&&cars.length>0&&<Loader title="Updating results..." description="Your selected filters are being applied."/>}
    </section>
  </div>;
}
