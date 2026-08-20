import CompassNavigatorSection from "@/Components/compass-navigator-section/page";
import MapSection from "@/Components/home-page/MapSection";
import InsightHeading from "@/Components/Insight-Heading";
import { API_BASE_URL } from "@/constant";

export default async function Home() {
  const mapData = await fetch(`${API_BASE_URL}/fow/mapData`, {
    headers: {
      Authorization: `Bearer ${process.env.BARRIER_TOKEN}`,
    },
  }).then((res) => res.json());

  const regions = await fetch(`${API_BASE_URL}/fow/regions`, {
    headers: {
      Authorization: `Bearer ${process.env.BARRIER_TOKEN}`,
    },
  }).then((res) => res.json());

  // const mapData: any[] = []
  // const regions: any = []

  return (
    <div style={{ scrollBehavior: "smooth" }}>
      <MapSection data={mapData} />

      <InsightHeading regions={regions} />

      {/* Future Of Work Compass Navigator Container */}
      <CompassNavigatorSection regions={regions} />
    </div>
  );
}
