import Breadcrumb from '@/components/layout/Breadcrumb';
import AboutSection from '@/components/sections/AboutSection';
import LicensesSection from '@/components/sections/LicensesSection';
import ContactsSection from '@/components/sections/ContactsSection';

export const metadata = {
  alternates: { canonical: '/o-nas' },
  title: 'О нас',
  description: 'О стоматологии доктора Рамазановой Зульфии в Астрахани. Наша история, философия и ценности.',
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'О нас', href: '/o-nas' }]} />
      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>О нас</h1>
          <div className="gold-bar" />
        </div>
      </div>
      <AboutSection />
      <LicensesSection />
      <ContactsSection />
    </>
  );
}
