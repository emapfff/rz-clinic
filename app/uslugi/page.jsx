import Breadcrumb from '@/components/layout/Breadcrumb';
import ServicesSection from '@/components/sections/ServicesSection';
import AppointmentSection from '@/components/sections/AppointmentSection';

export const metadata = {
  alternates: { canonical: '/uslugi' },
  title: 'Стоматологические услуги в Астрахани',
  description: 'Все услуги стоматологии доктора Рамазановой Зульфии в Астрахани. Имплантация, ортодонтия, протезирование и многое другое.',
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Услуги', href: '/uslugi' }]} />
      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>Услуги</h1>
          <div className="gold-bar" />
          <p className="text-sm text-dark/60 max-w-xl mt-2">
            Полный спектр стоматологических услуг для всей семьи. Современное оборудование, опытные специалисты, комфортная атмосфера.
          </p>
        </div>
      </div>
      <ServicesSection />
      <AppointmentSection />
    </>
  );
}
