import { SALON_INFO } from './constants';

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: SALON_INFO.nameFull,
  image: 'https://almita.ru/images/salon.jpg',
  '@id': 'https://almita.ru',
  url: 'https://almita.ru',
  telephone: SALON_INFO.phone,
  priceRange: '₽₽',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Мясниковой, д. 30',
    addressLocality: 'Новосибирск',
    postalCode: '630061',
    addressCountry: 'RU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SALON_INFO.coords.lat,
    longitude: SALON_INFO.coords.lng,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '10:00',
    closes: '20:00',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: SALON_INFO.rating,
    reviewCount: SALON_INFO.totalReviews,
    bestRating: 5,
  },
  sameAs: [],
};