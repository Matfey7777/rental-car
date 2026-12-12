"use client";
import { useEffect } from "react";
import styles from "../route-state.module.css";
export default function CarError({error,reset}:{error:Error&{digest?:string};reset:()=>void}) {
  useEffect(()=>{console.error("Car details route error:",error)},[error]);
  return <section className={styles.state} role="alert"><span className={styles.eyebrow}>Unable to load vehicle</span><h1>Something went wrong</h1><p>We could not retrieve this car right now. Please try again.</p><button type="button" onClick={reset}>Try again</button></section>;
}
