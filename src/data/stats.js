/**
 * "Sayılarla InnoPark" — figures and sector breakdown exactly as published
 * at innopark.com.tr (homepage teaser of https://innopark.com.tr/sayilarla-innopark).
 * Sector colors reproduce the site's own chart palette.
 */

export const statsIntro =
  'InnoPark Teknoloji Geliştirme Bölgesi, tamamlanan ve halen yürütülen projelerle Ar-Ge, İnovasyon ve Girişimcilik alanlarındaki ekosistemini genişletmeye devam etmektedir.';

export const stats = [
  { id: 'ongoing', value: 117, label: 'Devam Eden Proje Sayısı' },
  { id: 'completed', value: 333, label: 'Tamamlanan Proje Sayısı' },
  { id: 'intl-patent', value: 35, label: 'Uluslararası Patent' },
  { id: 'total-patent', value: 152, label: 'Toplam Patent' },
  { id: 'product', value: 367, label: 'Ürün Çıktısı' },
];

export const sectorBreakdown = [
  { id: 'elektronik', label: 'Elektronik Otomasyon', value: 26, color: '#ff558f' },
  { id: 'bilisim', label: 'Bilişim', value: 25, color: '#2885af' },
  { id: 'makine', label: 'Makine', value: 18, color: '#ff7500' },
  { id: 'enerji', label: 'Enerji', value: 9, color: '#6fd4b4' },
  { id: 'biyoteknoloji', label: 'Biyoteknoloji', value: 7, color: '#29aa70' },
  { id: 'kimya', label: 'Kimya', value: 6, color: '#ce39ae' },
  { id: 'diger', label: 'Diğer', value: 9, color: '#d8c13e' },
];
