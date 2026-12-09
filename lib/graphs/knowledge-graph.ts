import { nearbyPlaceSearchUrl, nearbyPlaces } from '../content/aliante-content';
import {
  absoluteImageUrl,
  gbpPhotoStrip,
  ogImage,
  pageHero,
  siteImages,
} from '../content/site-images';
import { type SiteNeighborhood, siteConfig } from '../site-config';
import { graphIds } from './ids';

const isInsideAliante = (n: SiteNeighborhood) => !('outsideAliante' in n && n.outsideAliante);

/** Knowledge graph: Organization, LocalBusiness, Places, Services, OfferCatalog */
export function buildKnowledgeGraph() {
  const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  };

  const organization = {
    '@type': 'Organization',
    '@id': graphIds.organization,
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteImageUrl(ogImage),
      width: 1200,
      height: 630,
    },
    description: `Hyperlocal real estate services in ${siteConfig.areaName}, ${siteConfig.region} since ${siteConfig.foundedYear}`,
    foundingDate: String(siteConfig.foundedYear),
    email: siteConfig.email,
    telephone: siteConfig.phoneTel,
    address: postalAddress,
    parentOrganization: { '@id': graphIds.brokerage },
    employee: { '@id': graphIds.agent },
    founder: { '@id': graphIds.agent },
    areaServed: [{ '@id': graphIds.aliantePlace }, { '@id': graphIds.northLasVegas }],
    hasOfferCatalog: { '@id': graphIds.offerCatalog },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phoneTel,
      contactType: 'customer service',
      areaServed: 'US-NV',
      availableLanguage: ['English'],
    },
    ...(siteConfig.sameAs.length > 0 ? { sameAs: [...siteConfig.sameAs] } : {}),
  };

  const localBusiness = {
    '@type': ['LocalBusiness', 'RealEstateAgent'],
    '@id': graphIds.localBusiness,
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    // No aggregateRating / self-serving Review — Google ineligible for LocalBusiness stars.
    logo: {
      '@type': 'ImageObject',
      url: absoluteImageUrl(ogImage),
      width: 1200,
      height: 630,
    },
    image: [
      absoluteImageUrl(ogImage),
      absoluteImageUrl(siteImages.officeNap),
      absoluteImageUrl(siteImages.golfFairway),
      absoluteImageUrl(siteImages.sunCity),
      absoluteImageUrl(siteImages.gatedGate),
      absoluteImageUrl(siteImages.amenities),
    ],
    telephone: siteConfig.phoneTel,
    email: siteConfig.email,
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    priceRange: '$$',
    parentOrganization: { '@id': graphIds.organization },
    employee: { '@id': graphIds.agent },
    areaServed: [
      { '@id': graphIds.aliantePlace },
      ...siteConfig.neighborhoods.map((n) => ({ '@id': graphIds.neighborhood(n.slug) })),
    ],
    hasMap: siteConfig.maps.placeUrl,
    ...(siteConfig.sameAs.length > 0 ? { sameAs: [...siteConfig.sameAs] } : {}),
    photo: gbpPhotoStrip.map((photo, index) => ({
      '@type': 'ImageObject',
      '@id': `${siteConfig.siteUrl}/#gbp-photo-${index + 1}`,
      url: absoluteImageUrl(photo),
      contentUrl: absoluteImageUrl(photo),
      name: photo.alt,
      description: photo.alt,
    })),
  };

  const aliantePlace = {
    '@type': 'Place',
    '@id': graphIds.aliantePlace,
    name: 'Aliante',
    description:
      'Master-planned community in North Las Vegas, Nevada (89084) with gated neighborhoods, golf, and Sun City Aliante 55+ living.',
    url: `${siteConfig.siteUrl}/neighborhoods`,
    image: absoluteImageUrl(ogImage),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'North Las Vegas',
      addressRegion: 'NV',
      postalCode: siteConfig.zipCode,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    containedInPlace: {
      '@type': 'City',
      '@id': graphIds.northLasVegas,
      name: 'North Las Vegas',
      sameAs: graphIds.northLasVegas,
    },
    containsPlace: siteConfig.neighborhoods.filter(isInsideAliante).map((n) => ({
      '@id': graphIds.neighborhood(n.slug),
    })),
  };

  const neighborhoodPlaces = siteConfig.neighborhoods.map((n) => {
    const path = 'path' in n && typeof n.path === 'string' ? n.path : `/neighborhoods/${n.slug}`;
    const insideAliante = isInsideAliante(n);
    return {
      '@type': 'Place',
      '@id': graphIds.neighborhood(n.slug),
      name: n.name,
      description: n.summary,
      url: `${siteConfig.siteUrl}${path}`,
      image: absoluteImageUrl(pageHero(path)),
      containedInPlace: { '@id': insideAliante ? graphIds.aliantePlace : graphIds.northLasVegas },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'North Las Vegas',
        addressRegion: 'NV',
        // Outside the master plan the ZIP is confirmed per lot, not assumed to be 89084.
        ...(insideAliante ? { postalCode: siteConfig.zipCode } : {}),
        addressCountry: 'US',
      },
    };
  });

  const services = siteConfig.services.map((service) => ({
    '@type': 'Service',
    '@id': graphIds.service(service.slug),
    name: service.name,
    description: service.description,
    url: `${siteConfig.siteUrl}${service.url}`,
    provider: { '@id': graphIds.agent },
    areaServed: { '@id': graphIds.aliantePlace },
    serviceType: 'RealEstate',
  }));

  const offerCatalog = {
    '@type': 'OfferCatalog',
    '@id': graphIds.offerCatalog,
    name: `${siteConfig.areaName} Real Estate Services`,
    itemListElement: siteConfig.services.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: { '@id': graphIds.service(service.slug) },
    })),
  };

  const builders = siteConfig.builders.map((builder) => ({
    '@type': 'Organization',
    '@id': graphIds.builder(builder.slug),
    name: builder.name,
    url: `${siteConfig.siteUrl}/builders/${builder.slug}`,
    areaServed: { '@id': graphIds.aliantePlace },
  }));

  const nearbyAttractions = nearbyPlaces.map((place) => ({
    '@type': 'TouristAttraction',
    '@id': graphIds.nearbyPlace(place.id),
    name: place.name,
    description: place.description,
    url: nearbyPlaceSearchUrl(place.mapsQuery),
    touristType: place.category,
    containedInPlace: { '@id': graphIds.aliantePlace },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'North Las Vegas',
      addressRegion: 'NV',
      postalCode: siteConfig.zipCode,
      addressCountry: 'US',
    },
  }));

  const nearbyItemList = {
    '@type': 'ItemList',
    '@id': `${siteConfig.siteUrl}/contact#nearby-itemlist`,
    name: "What's nearby Aliante Corporate Center",
    numberOfItems: nearbyPlaces.length,
    itemListElement: nearbyPlaces.map((place, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: place.name,
      url: nearbyPlaceSearchUrl(place.mapsQuery),
      item: { '@id': graphIds.nearbyPlace(place.id) },
    })),
  };

  return [
    organization,
    localBusiness,
    aliantePlace,
    ...neighborhoodPlaces,
    ...services,
    offerCatalog,
    ...builders,
    ...nearbyAttractions,
    nearbyItemList,
  ];
}
