import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import HeroCarousel from "@/components/HeroCarousel";
import ExploreCourses from "@/components/ExploreCourses";
import ImageScroller from "@/components/ImageScroller";
import MeetOurStars from "@/components/MeetOurStars";
import GoldMedal from "@/components/GoldMedal";
import ChampionCourses from "@/components/ChampionCourses";
import RequestCallback from "@/components/RequestCallback";
import { CampusVideos, VideoTestimonials } from "@/components/Videos";
import GoogleReviews from "@/components/GoogleReviews";
import WaveDivider from "@/components/WaveDivider";
import FormulaTicker from "@/components/FormulaTicker";
import Faculty from "@/components/Faculty";
import OurLocationSection from "@/components/OurLocationSection";

export default function HomePage() {
  return (
    <main id="home">
      <Hero />
      <WaveDivider fill="#6D5BD0" bg="#ffffff" />
      <Stats />
      <WaveDivider fill="#6D5BD0" bg="#EFEFEA" flip />
      <FormulaTicker />
      <HeroCarousel />
      <ExploreCourses />
      <ImageScroller />
      <MeetOurStars />
      <GoldMedal />
      <ChampionCourses />
      <Faculty />
      <RequestCallback />
      <CampusVideos />
      <VideoTestimonials />
      <GoogleReviews />
      <OurLocationSection />
    </main>
  );
}
