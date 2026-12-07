import HeroSection       from '@/components/sections/HeroSection';
import BracesInstallmentSection from '@/components/sections/BracesInstallmentSection';
import ServicesSection   from '@/components/sections/ServicesSection';
import SpecialistsSection from '@/components/sections/SpecialistsSection';
import StatsSection      from '@/components/sections/StatsSection';
import AboutSection      from '@/components/sections/AboutSection';
import ReviewsSection    from '@/components/sections/ReviewsSection';
import AppointmentSection from '@/components/sections/AppointmentSection';

export const metadata = {
  alternates: { canonical: '/' },
  title: { absolute: 'Стоматология в Астрахани — клиника доктора Рамазановой Зульфии' },
  description: 'Стоматология доктора Рамазановой Зульфии в Астрахани. Имплантация зубов, ортодонтия, протезирование. Запись онлайн.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BracesInstallmentSection />
      <ServicesSection limit={6} />
      <SpecialistsSection carousel />
      <StatsSection />
      <AboutSection />
      <ReviewsSection />
      <AppointmentSection />
    </>
  );
}
