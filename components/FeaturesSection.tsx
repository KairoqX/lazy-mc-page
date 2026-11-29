import { Coins, Users, Store } from "lucide-react";
import FeatureCard from "./FeatureCard";
import { IMAGES } from "@/lib/images";

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-[#e3d4ae] py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <FeatureCard icon={Coins} image={IMAGES.survival} title="ECONOMY" text="Earn money, grow your wealth and build your own fortune." />
        <FeatureCard icon={Users} image={IMAGES.community} title="CROSSPLAY" text="Java and Bedrock players play together on the same server." />
        <FeatureCard icon={Store} image={IMAGES.adventure} title="MARKETS" text="Buy, sell and trade with other players in a living player economy." />
      </div>
    </section>
  );
}
