/**
 * Footer — exact contact details, brand list, newsletter copy and
 * copyright as published in the site footer of innopark.com.tr. Quick
 * links that had no local counterpart (Kariyer, Gizlilik Politikası,
 * Kvkk) are left out rather than sent back to the official site.
 */

export const footerContact = {
  address: 'Büyükkayacık Mah. 101. Cadde No:2, 42250 Selçuklu/Konya',
  phone: '+90 (332) 999 14 88',
  phoneHref: 'tel:3329991488',
  fax: '+90 (332) 999 14 94',
  email: 'bilgi@innopark.com.tr',
  kep: 'innopark@hs01.kep.tr',
};

export const footerSupportCta = { label: 'Teknik Destek Al', href: '#contact' };

export const footerQuickLinks = [
  { label: 'Hakkımızda', href: '#about' },
  { label: 'Ekosistem', href: '#ecosystem' },
  { label: 'Firmalarımız', href: '#companies' },
  { label: 'Markalarımız', href: '#brands' },
  { label: 'Etkinlikler', href: '#events' },
  { label: 'İletişim', href: '#contact' },
  { label: 'InnoPark Başvuru', href: '#ecosystem' },
  { label: 'Portal Girişi', href: 'https://portal.innopark.com.tr' },
  { label: 'Sertifika Doğrula', href: 'https://sertifika.innopark.com.tr/' },
];

export const footerNewsletter = {
  label: 'E-posta',
  text: 'Bültene kaydolarak, InnoPark ile ilgili ilan ve duyurulardan haberdar olun.',
  cta: 'Gönder',
};

export const footerCopyright = 'Copyright © 2024 InnoPark AŞ. Tüm Hakları Saklıdır.';
export const footerPoweredBy = 'Powered By Ayyıldızsoft Yazılım LTD ŞTI.';

export const cookieBanner = {
  text: 'Bu site çerezler kullanmaktadır. Kabul ediyor musunuz?',
  policyLabel: 'Çerez Politikası Nedir?',
  accept: 'Kabul Et',
  reject: 'Reddet',
};
