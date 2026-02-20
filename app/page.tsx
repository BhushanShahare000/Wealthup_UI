import Header from "./components/Header";
import WealthCard from "./components/WealthCard";
import Roadmap from "./components/RoadmapSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header name="Ankit" />
        <div className="flex flex-col gap-8">
          <WealthCard score={43} />
          <Roadmap />
        </div>
      </div>
    </main>
  );
}