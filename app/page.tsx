import Header from "./components/Header";
import WealthCard from "./components/WealthCard";
import Roadmap from "./components/RoadmapSection";
import Image from "next/image";
import wealthup from "../public/wealthup.png";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center py-4 -mx-4 sm:-mx-6 lg:-mx-8 bg-[#1B2B4B] rounded-b-2xl mb-4">
          <Image src={wealthup} alt="WealthUp" width={150} height={32} className="h-8 w-auto" />
        </div>
        <Header name="Ankit" />
        <div className="flex flex-col gap-8">
          <WealthCard score={43} />
          <Roadmap />
        </div>
      </div>
    </main>
  );
}