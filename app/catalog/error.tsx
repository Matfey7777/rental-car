"use client";
import { useEffect } from "react";
import styles from "./route-state.module.css";
export default function CatalogError({error,reset}:{error:Error&{digest?:string};reset:()=>void}) {
  useEffect(()=>{console.error("Catalog route error:",error)},[error]);
  return <section className={styles.state} role="alert"><span className={styles.eyebrow}>Something went wrong</span><h1>We could not open the catalog</h1><p>Please try again. Your selected filters have not been changed.</p><button type="button" onClick={reset}>Try again</button></section>;
}
