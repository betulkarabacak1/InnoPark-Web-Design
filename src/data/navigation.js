/**
 * Mirrors the live navigation at innopark.com.tr — same labels, same
 * order. Every item here resolves to a section actually reproduced on
 * this page; items with no local counterpart (Yönetim Kurulu, Çevre ve
 * Kalite Politikamız, Kurumsal Kimlik, İnsan Kaynakları, S.S.S.) are left
 * out rather than sent back to the official site.
 */

export const navLinks = [
  { label: 'Anasayfa', href: '#top' },
  {
    label: 'Hakkımızda',
    href: '#about',
    dropdown: [
      { label: 'Bölgenin İnovasyon Üssü', href: '#about' },
      { label: 'Sayılarla Innopark', href: '#stats' },
      { label: 'Ekibimiz', href: '#team' },
    ],
  },
  {
    label: 'Ekosistem',
    href: '#ecosystem',
    dropdown: [
      { label: 'Ar-Ge Hizmetleri', href: '#ecosystem' },
      { label: 'Teknoloji Transfer Ofisi', href: '#ecosystem' },
      { label: 'InnoPark’a Giriş Başvurusu', href: '#ecosystem' },
    ],
  },
  { label: 'Firmalarımız', href: '#companies' },
  { label: 'Markalarımız', href: '#brands' },
  { label: 'Etkinlikler', href: '#events' },
  {
    label: 'İletişim',
    href: '#contact',
    dropdown: [{ label: 'Bize Ulaşın', href: '#contact' }],
  },
];

export const navCta = { label: 'Başvuru Yap', href: 'https://portal.innopark.com.tr' };

export const topBar = {
  phone: { label: '+90 (332) 999 14 88', href: 'tel:3329991488' },
  email: { label: 'bilgi@innopark.com.tr', href: 'mailto:bilgi@innopark.com.tr' },
  social: [
    { id: 'x', href: 'https://x.com/InnoparkTGB' },
    {
      id: 'linkedin',
      href: 'https://www.linkedin.com/company/innopark-konya-teknoloji-geli%C5%9Ftirme-b%C3%B6lgesi/',
    },
    { id: 'instagram', href: 'https://www.instagram.com/innoparktgb/' },
  ],
};
