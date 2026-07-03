import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { FeaturedCategories } from "@/components/sections/featured-categories";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Footer, WhatsAppFloat } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { QuickShopBar } from "@/components/sections/quick-shop-bar";
import { TrustedBy } from "@/components/sections/trusted-by";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuickShopBar />
        <FeaturedProducts />
        <TrustedBy />
        <FeaturedCategories />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
