/**
 * "Çözüm Ortaklarımız" — the homepage solution-partners logo strip.
 * The live site shows these logos without captions or names (no alt text
 * is published), so none is invented here.
 */
export const partnersHeading = 'Çözüm Ortaklarımız';
export const partnersSubtitle =
  'Binlerce işletme InnoPark’ı tercih etti. Onlar işlerine bakarken, biz altyapımızı her gün geliştiriyoruz.';

export const partnerLogos = Array.from({ length: 15 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  const ext = i === 11 ? 'png' : 'jpg'; // p12 was published as a .png
  return `/images/real/partners/p${n}.${ext}`;
});
