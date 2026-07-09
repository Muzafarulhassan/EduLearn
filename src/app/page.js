import CoursesHeading from "@/Component/Headings/CoursesHeading";
import CoursesSection from "@/Component/PageSection/CoursesSection";
import DataSection from "@/Component/PageSection/DataSection";
import HeroSection from "@/Component/PageSection/HeroSection";
import Learning from "@/Component/Learning";
import Navbar from "@/Component/Navbar/Navbar";
import PopularHeading from "@/Component/Headings/PopularHeading";
import PopularSection from "@/Component/PageSection/PopularSection";
import HeroHeading from "@/Component/Headings/HeroHeading";


export default function Home() {
  return (
    <div className="bg-gray-200">
      <Navbar/>
      <HeroSection/>
      <HeroHeading/>
      <DataSection/>
      <PopularHeading/>
      <PopularSection/>
      <CoursesHeading/>
      <CoursesSection/>
      <Learning/>
 
    </div>
  );
}
