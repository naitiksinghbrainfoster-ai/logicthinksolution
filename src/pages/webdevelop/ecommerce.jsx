import Footer from '../../components/Footer';
import HeroDigital from "../../components/web/ecommerce/herodigital";
import DigitalLeft from "../../components/web/ecommerce/digitalleft";
import Digitalright from "../../components/digital/digitalmarketing/digitalright";
function digitalmarketing() {
  return (
    <>
     <HeroDigital />
<section className="bg-[rgb(16,18,60)] py-16  lg:-mt-1 md:-mt-40 sm:-mt-40">
        
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10 px-6">

        {/* Left */}
        <DigitalLeft />

        {/* Right */}
        <Digitalright />

      </div>
       
    </section>
    <Footer />
    </>
  );
}

export default digitalmarketing;