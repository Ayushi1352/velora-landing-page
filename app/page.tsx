import rawData from "@/data/templates.json";
import type { RestaurantTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { ChefsSection } from "@/components/sections/ChefsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: RestaurantTemplateData = rawData;
const sectionData = templateData.categories.Restaurant.sections;
const commonData = templateData.common;
const menuData = sectionData.Menu?.variants?.RestaurantMenu1;

/*
  One landing page with a section for each page of the Velora website (no blog). Book a Table is merged
  into the contact section. Each section's id (templates.json) matches the header links ("#about" → id="about").
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.RestaurantHero1} dishes={menuData?.categories.flatMap((category) => category.items)} />
      <AboutSection data={sectionData.About?.variants?.RestaurantAbout1} />
      <MenuSection data={menuData} />
      <ChefsSection data={sectionData.Chefs?.variants?.RestaurantChefs1} />
      <GallerySection data={sectionData.Gallery?.variants?.RestaurantGallery1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.RestaurantTestimonials1} />
      <ContactSection
        data={sectionData.Contact?.variants?.RestaurantContact1}
        form={sectionData.ReservationForm?.variants?.RestaurantReservationForm1}
        company={commonData.company}
      />
    </main>
  );
}
