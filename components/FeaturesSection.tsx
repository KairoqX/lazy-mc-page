import { Pickaxe, Users, Compass } from "lucide-react";
import FeatureCard from "./FeatureCard";
import { IMAGES } from "@/lib/images";

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-[#e3d4ae] py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <FeatureCard icon={Pickaxe} image={IMAGES.survival} title="SURVIVAL" text="Explore the world, gather resources and build your dream base." />
        <FeatureCard icon={Users} image={IMAGES.community} title="COMMUNITY" text="Meet other players, collaborate and create lasting memories." />
        <FeatureCard icon={Compass} image={IMAGES.adventure} title="ADVENTURE" text="Discover new places and experience the freedom of survival." />
      </div>
    </section>
  );
}
