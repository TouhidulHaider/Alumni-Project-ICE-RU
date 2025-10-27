import AlumniStories from "@/components/AlumniStories";
import ChairmansSpeech from "@/components/ChairmansSpeech";
import CommunityMotive from "@/components/CommunityMotive";
import EventsList from "@/components/EventsList";
import Faqs from "@/components/Faqs";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/layouts/Footer";

type Event = {
  _id: string;
  title: string;
  date: string;
  location: string;
  description: string;
};

type Faq = {
  _id: string;
  question: string;
  answer: string;
};

type Story = {
  _id: string;
  title: string;
  summary: string;
  author: string;
  avatar?: string;
  createdAt: string;
};

const Home = async () => {
  let events: Event[] = [];
  let fetchError: string | null = null;
  let faqs: Faq[] = [];
  let stories: Story[] = [];

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/homepage/data`, {
      cache: "no-store",
      credentials: "include",
    });

    if (!res.ok) throw new Error("Failed to fetch homepage data");

    const data = await res.json();
    events = data.events || [];
    faqs = data.faqs || [];
    stories = data.stories || [];

    console.log(data.stories);
    
  } catch (error) {
    console.error("Failed to fetch homepage data:", error);
    fetchError = "Unable to load data at this time. Please try again later.";
  }

  return (
    <main className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0245B9] to-[#93C590] trapezoid-down h-[95rem]" />

      <div className="absolute inset-0 z-20">
        <div className="container-fluid">
          <HeroSection />
          <CommunityMotive />
          <EventsList events={events} error={fetchError} />
        </div>

        <ChairmansSpeech />

        <div className="container-fluid">
          <AlumniStories stories={stories} error={fetchError} />
          <Faqs faqs={faqs} error={fetchError} />
        </div>

        <Footer />
      </div>
    </main>
  );
};

export default Home;
