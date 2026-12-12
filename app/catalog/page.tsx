import type { Metadata } from "next";
import Catalog from "@/components/Catalog/Catalog";
export const metadata: Metadata = { title: "Find your rental car | RentalCar", description: "Browse available cars and find the right vehicle for your next trip." };
export default function CatalogPage() { return <Catalog />; }
