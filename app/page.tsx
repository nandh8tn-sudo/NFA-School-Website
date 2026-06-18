import Hero from '@/components/sections/Hero';
import QuickStats from '@/components/sections/QuickStats';
import WhyChooseNFA from '@/components/sections/WhyChooseNFA';
import AcademicExcellence from '@/components/sections/AcademicExcellence';
import CampusFacilities from '@/components/sections/CampusFacilities';
import AIFeatures from '@/components/sections/AIFeatures';
import StudentLife from '@/components/sections/StudentLife';
import DashboardPreviews from '@/components/sections/DashboardPreviews';
import Gallery from '@/components/sections/Gallery';
import Testimonials from '@/components/sections/Testimonials';
import AdmissionsCTA from '@/components/sections/AdmissionsCTA';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <QuickStats />
      <WhyChooseNFA />
      <AcademicExcellence />
      <CampusFacilities />
      <AIFeatures />
      <StudentLife />
      <DashboardPreviews />
      <Gallery />
      <Testimonials />
      <AdmissionsCTA />
    </div>
  );
}
