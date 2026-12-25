import { Leaf, Heart, Briefcase } from 'lucide-react';

// Background images from Unsplash organized by category
// All images are free to use under the Unsplash License
// Credit is given to photographers as required

export const backgroundImages = [
  // ===========================================
  // ECO CATEGORY - Forest, nature, green landscapes
  // ===========================================
  {
    id: 'misty-forest',
    filename: 'misty-forest-cristofer-maximilian.webp',
    category: 'eco',
    photographer: 'Cristofer Maximilian',
    photographerUrl: 'https://unsplash.com/@cristofer',
    unsplashUrl: 'https://unsplash.com/photos/kiI9wQPFw8E',
    location: 'Portland, Oregon',
    description: 'Misty green forest during daytime',
  },
  {
    id: 'amazon-canopy',
    filename: 'amazon-canopy-madeline-hogan.webp',
    category: 'eco',
    photographer: 'Madeline Hogan',
    photographerUrl: 'https://unsplash.com/@madelinedale',
    unsplashUrl: 'https://unsplash.com/photos/AycIWyyCuVo',
    location: 'Amazon Rainforest, Peru',
    description: 'Looking up into the canopy of a tropical forest',
  },
  {
    id: 'mountain-mist',
    filename: 'mountain-mist-luca-bravo.webp',
    category: 'eco',
    photographer: 'Luca Bravo',
    photographerUrl: 'https://unsplash.com/@lucabravo',
    unsplashUrl: 'https://unsplash.com/photos/1ityuURfcQQ',
    location: 'Falcade, Italy',
    description: 'Misty forest landscape with evergreen trees',
  },
  {
    id: 'meadow-mountains',
    filename: 'meadow-mountains-brice-cooper.webp',
    category: 'eco',
    photographer: 'Brice Cooper',
    photographerUrl: 'https://unsplash.com/@brice_cooper18',
    unsplashUrl: 'https://unsplash.com/photos/jiTG4IQo3o4',
    location: 'Unknown',
    description: 'A field of flowers with mountains in the background',
  },
  {
    id: 'aerial-forest-river',
    filename: 'aerial-forest-river-ivars-utinans.webp',
    category: 'eco',
    photographer: 'Ivars Utināns',
    photographerUrl: 'https://unsplash.com/@ivoprod',
    unsplashUrl: 'https://unsplash.com/photos/vkQgb1lZZPQ',
    location: 'Latvia',
    description: 'Aerial view of green trees and river during daytime',
  },

  // ===========================================
  // SOCIAL CATEGORY - Community, people, warm tones
  // ===========================================
  {
    id: 'dancing-sunset',
    filename: 'social-dancing-sunset-vitalygariev.webp',
    category: 'social',
    photographer: 'Vitaly Gariev',
    photographerUrl: 'https://unsplash.com/@silverkblack',
    unsplashUrl: 'https://unsplash.com/photos/3r6KHljUdx4',
    location: 'Unknown',
    description: 'Silhouettes of people dancing by the water at sunset',
  },
  {
    id: 'bridge-sunset',
    filename: 'social-bridge-sunset-fatihbeki.webp',
    category: 'social',
    photographer: 'Fatih Beki',
    photographerUrl: 'https://unsplash.com/@fatihbeki',
    unsplashUrl: 'https://unsplash.com/photos/sN3PAYxDHRY',
    location: 'Unknown',
    description: 'People on a bridge overlooking a city skyline at sunset',
  },
  {
    id: 'mountain-group',
    filename: 'social-mountain-group-changduong.webp',
    category: 'social',
    photographer: 'Chang Duong',
    photographerUrl: 'https://unsplash.com/@changduong',
    unsplashUrl: 'https://unsplash.com/photos/Sj0iMtq_Z4w',
    location: 'Unknown',
    description: 'Silhouette of six persons on top of mountain',
  },
  {
    id: 'sunset-walk',
    filename: 'social-sunset-walk-jedvillejo.webp',
    category: 'social',
    photographer: 'Jed Villejo',
    photographerUrl: 'https://unsplash.com/@jmvillejo',
    unsplashUrl: 'https://unsplash.com/photos/bEcC0nyIp2g',
    location: 'Unknown',
    description: 'People walking together at sunset',
  },
  {
    id: 'friends-sunset',
    filename: 'social-friends-sunset-simonmaage.webp',
    category: 'social',
    photographer: 'Simon Maage',
    photographerUrl: 'https://unsplash.com/@simonmaage',
    unsplashUrl: 'https://unsplash.com/photos/tXiMrX3Gc-g',
    location: 'Unknown',
    description: 'Friends standing together at sunset',
  },

  // ===========================================
  // BUSINESS CATEGORY - Architecture, corporate, blue tones
  // ===========================================
  {
    id: 'bosco-verticale',
    filename: 'business-bosco-verticale-victor.webp',
    category: 'business',
    photographer: 'Victor',
    photographerUrl: 'https://unsplash.com/@victor_g',
    unsplashUrl: 'https://unsplash.com/photos/0NJ9urGXrIg',
    location: 'Milan, Italy',
    description: 'Bosco Verticale - building covered in plants',
  },
  {
    id: 'glass-terraces',
    filename: 'business-glass-terraces-sergeibezzubov.webp',
    category: 'business',
    photographer: 'SERGEI BEZZUBOV',
    photographerUrl: 'https://unsplash.com/@bfrths',
    unsplashUrl: 'https://unsplash.com/photos/ym8RkiNaLog',
    location: 'Unknown',
    description: 'Modern building with glass facade and green terraces',
  },
  {
    id: 'office-trees',
    filename: 'business-office-trees-nhn.webp',
    category: 'business',
    photographer: 'NHN',
    photographerUrl: 'https://unsplash.com/@nhn',
    unsplashUrl: 'https://unsplash.com/photos/5xMmlKqhcfI',
    location: 'Unknown',
    description: 'Modern office buildings behind lush green trees',
  },
  {
    id: 'solar-panels',
    filename: 'business-solar-panels-ledc.webp',
    category: 'business',
    photographer: 'LEDC',
    photographerUrl: 'https://unsplash.com/@ledc',
    unsplashUrl: 'https://unsplash.com/photos/IjIBzJAJrf8',
    location: 'Unknown',
    description: 'Modern building facade covered in solar panels',
  },
  {
    id: 'wind-turbines',
    filename: 'business-wind-turbines-karstenwurth.webp',
    category: 'business',
    photographer: 'Karsten Würth',
    photographerUrl: 'https://unsplash.com/@karsten_wuerth',
    unsplashUrl: 'https://unsplash.com/photos/ZKWgoRUYuMk',
    location: 'Unknown',
    description: 'White windmills on green grass field under blue sky',
  },
];

export const backgroundCategories = [
  { id: 'eco', label: 'Natur', Icon: Leaf },
  { id: 'social', label: 'Menschen', Icon: Heart },
  { id: 'business', label: 'Architektur', Icon: Briefcase },
];

export const getBackgroundsByCategory = (category) => backgroundImages.filter((bg) => bg.category === category);

const shuffle = (list) => {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const queues = Object.fromEntries(
  backgroundCategories.map(({ id }) => [id, shuffle(getBackgroundsByCategory(id))])
);

// Random order per visit, every photo comes up once before one repeats
export const nextBackground = (category) => {
  const next = queues[category].shift();
  queues[category].push(next);
  return next;
};
