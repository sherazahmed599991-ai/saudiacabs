import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ZiyaratCityPage from "@/components/ZiyaratCityPage";
import { ziyaratCities } from "@/lib/ziyarat";

const data = ziyaratCities.madinah;

export const metadata: Metadata = buildMetadata({
  title: data.title,
  // Too long for the " | Saudia Cabs" suffix, so the title stands alone.
  absoluteTitle: data.title,
  description: data.description,
  path: "/services/ziyarat-tours/madinah/",
  keywords: [
    "madinah ziyarat taxi",
    "madinah ziyarat tour",
    "madinah holy sites tour",
    "madinah ziyarat private car",
  ],
});

export default function MadinahZiyaratPage() {
  return <ZiyaratCityPage data={data} />;
}
