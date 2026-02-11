import Header from "@/components/header";
import Hero from "@/components/hero";
import Heritage from "@/components/heritage";
import Locations from "@/components/locations";
import Rooms from "@/components/rooms";
import Gallery from "@/components/gallery";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Heritage />
        <Locations />
        <Rooms />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
