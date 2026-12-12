"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCarById } from "@/hooks/useCarById";
import CarDetails from "@/components/CarDetails/CarDetails";
import Loader from "@/components/Loader/Loader";
import styles from "./page.module.css";
export default function CarDetailsPage() {
  const { carId } = useParams<{carId:string}>();
  const { data: car, isPending, isError, refetch, isFetching } = useCarById(carId);
  if (isPending) return <Loader variant="page" title="Loading car details..." description="Getting the vehicle information ready." />;
  if (isError || !car) return <section className={styles.state} role="alert"><h1>We could not find this car</h1><p>The vehicle may have been removed or the connection failed.</p><div className={styles.actions}><button type="button" onClick={()=>refetch()} disabled={isFetching}>{isFetching?"Trying again...":"Try again"}</button><Link href="/catalog">Back to catalog</Link></div></section>;
  return <CarDetails car={car} />;
}
