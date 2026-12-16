import Navbar from "../components/Navbar";
import SEO from "../components/SEO";

import TechByLanding from "../components/TechByLanding";


export default function Home() {
  return (
    <>
     <SEO
    title="TechBy | Find IT Jobs & Recruitment Opportunities"
    description="Discover IT jobs, remote opportunities, recruitment updates and career resources on TechBy."
    path="/"
  />
      <Navbar />

      <TechByLanding/>

    </>
  );
}
