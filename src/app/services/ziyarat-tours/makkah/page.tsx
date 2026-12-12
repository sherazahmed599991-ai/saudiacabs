import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ZiyaratCityPage from "@/components/ZiyaratCityPage";
import { ziyaratCities } from "@/lib/ziyarat";

const data = ziyaratCities.makkah;

export const metadata: Metadata = buildMetadata({
  title: data.title,
  // Too long for the " | Saudia Cabs" suffix, so the title stands alone.
  absoluteTitle: data.title,
  description: data.description,
  path: "/services/ziyarat-tours/makkah/",
  keywords: [
    "makkah ziyarat taxi",
    "makkah ziyarat tour",
    "makkah holy sites tour",
    "makkah ziyarat private car",
  ],
});

export default function MakkahZiyaratPage() {
  return <ZiyaratCityPage data={data} />;
}
