export const SITE_DATA = {
  "siteName": "Strasbourg Appartement",
  "contactEmail": "puflorent@gmail.com",
  "contactPhone": "+33 6 42 98 45 35",
  "currency": "€",
  "language": "fr",
  "properties": [
    {
      "name": "Appartement 2 chambres - Strasbourg",
      "bedrooms": 2,
      "bathrooms": 1,
      "location": "Strasbourg, Alsace, France",
      "maxGuests": 4,
      "pricePerNight": 120,
      "amenities": [
        "Wi-Fi",
        "Cuisine équipée",
        "Linge de maison",
        "Centre-ville",
        "Proche cathédrale",
        "Quartier de la Petite France",
        "Transports en commun"
      ],
      "description": "Superbe appartement de 2 chambres au cœur de Strasbourg, capitale de l'Alsace et siège du Parlement européen. À deux pas de la majestueuse cathédrale Notre-Dame et du pittoresque quartier de la Petite France, classé au patrimoine mondial de l'UNESCO. Idéal pour découvrir l'art de vivre alsacien, entre maisons à colombages, marchés animés et gastronomie raffinée."
    }
  ]
};

export type SiteData = typeof SITE_DATA;
