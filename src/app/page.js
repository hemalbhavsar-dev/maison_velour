import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import FeaturedCollection from "@/components/products/FeaturedCollection";
import BrandStory from "@/components/brand/BrandStory";
import Marquee from "@/components/marquee/Marquee";
import Lookbook from "@/components/lookbook/Lookbook";
import Newsletter from "@/components/newsletter/Newsletter";
import Footer from "@/components/footer/Footer";
export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar></Navbar>
      <Hero></Hero>
      <FeaturedCollection></FeaturedCollection>
      <BrandStory></BrandStory>
      <Marquee></Marquee>
      <Lookbook></Lookbook>
      <Newsletter></Newsletter>
      <Footer></Footer>
    </main>
  );
}