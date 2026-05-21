import Footer from '../components/Footer'
import HeroAbout from "../components/aboutsection/heroabout";
import AboutLogic from '../components/homesection/aboutlogic';
import Mission from '../components/aboutsection/mission';
import Values from '../components/aboutsection/ourvalues';
import Video from '../components/homesection/homevideosection'
import HomeFeedbackSection from '../components/homesection/homefeedbacksection'
function About() {
  return (
    <>
      <HeroAbout />
      <AboutLogic />
      <Mission />
      <Values />
      <Video />
      <HomeFeedbackSection/>
      <Footer />
    </>
    
  );
}

export default About;