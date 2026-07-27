import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategoryBar from "@/components/CategoryBar";
import ProductGrid from "@/components/ProductGrid";
import FeatureBar from "@/components/FeatureBar";
import TrustBadges from "@/components/sidebar/TrustBadges";
import CartSummary from "@/components/sidebar/CartSummary";
import PromoBanner from "@/components/sidebar/PromoBanner";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[#f8fafc]">
      <Header />

      <main className="mx-auto grid w-full max-w-[1280px] grid-cols-12 gap-6 px-6 py-6">
        <div className="col-span-12 space-y-6 lg:col-span-8">
          <HeroBanner />
          <CategoryBar />
          <ProductGrid />
          <FeatureBar />
        </div>

        <div className="col-span-12 space-y-4 lg:col-span-4">
          <div className="lg:sticky lg:top-[86px] lg:space-y-4">
            <TrustBadges />
            <CartSummary />
            <PromoBanner />
          </div>
        </div>
      </main>
    </div>
  );
}
