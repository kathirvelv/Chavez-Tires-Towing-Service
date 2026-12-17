/**
 * Central business configuration for Chavez Tires & Towing Service.
 * Update phoneDisplay / phoneHref with the live dispatch line before final launch.
 */
export const SITE_CONFIG = {
  businessName: 'Chavez Tires & Towing Service',
  shortName: 'Chavez Tires & Towing',
  phoneDisplay: '(919) 555-0195',
  phoneHref: 'tel:+19195550195',
  smsHref: 'sms:+19195550195',
  addressLine1: '819 S Brightleaf Blvd',
  addressLine2: 'Smithfield, NC 27577',
  fullAddress: '819 S Brightleaf Blvd, Smithfield, NC 27577',
  corridor: 'I-95 Corridor • Exits 90–98 • US-70 & US-301',
  coordinates: {
    lat: 35.5021,
    lng: -78.3489,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=819+S+Brightleaf+Blvd+Smithfield+NC+27577',
  appleMapsUrl:
    'https://maps.apple.com/?address=819%20S%20Brightleaf%20Blvd,%20Smithfield,%20NC%2027577',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-78.3620%2C35.4940%2C-78.3360%2C35.5110&layer=mapnik&marker=35.5021%2C-78.3489',
  hours: {
    dispatch: {
      en: '24/7 Emergency Towing & I-95 Roadside',
      es: 'Grúa de Emergencia y Asistencia I-95 24/7',
    },
    tireShop: {
      en: 'Mon–Sat: 7:30 AM – 7:00 PM • Sun: Emergency Road Calls',
      es: 'Lun–Sáb: 7:30 AM – 7:00 PM • Dom: Llamadas de Emergencia',
    },
  },
  rates: {
    localHookup: 75,
    highwayHookup: 95,
    perMile: 4,
    tireChange: 65,
    flatRepair: 35,
    lockout: 65,
    jumpStart: 55,
    winchOut: 95,
  },
};
