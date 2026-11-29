import { Coins, Users, MessageCircle } from "lucide-react";
import FeatureCard from "./FeatureCard";
import { IMAGES } from "@/lib/images";

// Only features that are confirmed for the server: the economy game mode, Java + Bedrock
// crossplay (see lib/config.ts) and the Discord community. Add more here once confirmed.
export default function FeaturesSection() {
  return (
    <section id="features" className="bg-[#e3d4ae] py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <FeatureCard icon={Coins} image={IMAGES.survival} title="ECONOMY SURVIVAL" text="Survive, earn money and grow your wealth in a world with its own economy." />
        <FeatureCard icon={Users} image={IMAGES.community} title="CROSSPLAY" text="Java and Bedrock players play together on the same server." />
        <FeatureCard icon={MessageCircle} image={IMAGES.adventure} title="COMMUNITY" text="Join our Discord to meet other players and stay up to date." />
      </div>
    </section>
  );
}
