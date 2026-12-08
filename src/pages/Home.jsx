import Navbar from "../components/Navbar";
import RecentJobs from "../components/RecentJobs";
import Footer from "../components/Footer";
import Hero from "../components/AnnouncementBar";
import MobileBottomBar from "../components/MobileBottomBar";
import JobNewsSection from "../components/JobNewsSection";
import CompanyCarousel from "../components/RecruiterAllJobs";
import TechByLanding from "../components/TechByLanding";
import RecruiterAllJobs from "../components/RecruiterAllJobs";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* <MobileBottomBar /> */}
      {/* <Hero /> */}
      {/* <RecruiterAllJobs /> */}
      {/* <RecentJobs /> */}
      <TechByLanding/>
      {/* <JobNewsSection /> */}
      {/* <Footer /> */}
    </>
  );
}
