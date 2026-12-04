import HomeHero from "@/components/sections/HomeHero"
import AboutIntroduction from "@/components/sections/AboutIntroduction"
import FeaturedPortfolio from "@/components/sections/FeaturedPortfolio"
import HomeServices from "@/components/sections/HomeServices"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import HomeStatistics from "@/components/sections/HomeStatistics"
import Testimonials from "@/components/sections/Testimonials"
import HomeCTA from "@/components/sections/HomeCTA"

function Home() {
  return (
    <>
      <HomeHero />
      <AboutIntroduction />
      <FeaturedPortfolio />
      <HomeServices />
      <WhyChooseUs />
      <HomeStatistics />
      <Testimonials />
      <HomeCTA />
    </>
  )
}

export default Home