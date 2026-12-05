import type { Guide } from './types';

export const GUIDE_ICONS: Record<Guide['category'], string> = {
  essentials: '🧳',
  seasons: '🌦️',
  transport: '🚆',
  food: '🍛',
  culture: '🛕',
  safety: '🛟',
};

export const GUIDES: Guide[] = [
  {
    id: 'first-time-essentials',
    title: 'First-time visitor essentials',
    summary: 'Entry, money, connectivity and everyday etiquette — everything to sort out before you land.',
    category: 'essentials',
    readMinutes: 6,
    updated: '2026-12-01',
    sections: [
      {
        heading: 'Entry and visas',
        body: [
          'Most nationalities need an Electronic Travel Authorization (ETA) or visa before arrival. Apply only through the official Sri Lanka Department of Immigration & Emigration website — third-party sites often charge extra.',
          'Your passport should be valid for at least six months from your arrival date. Rules change, so always check the official source before you travel.',
        ],
      },
      {
        heading: 'Money',
        body: [
          'The currency is the Sri Lankan Rupee (LKR). ATMs are common in towns; cards are widely accepted in hotels and larger restaurants but cash is king for tuk-tuks, markets and small guesthouses.',
        ],
        list: [
          'Tell your bank you are travelling to avoid card blocks.',
          'Keep small notes (100, 500, 1000) for tuk-tuks and tips.',
          'A 10% service charge is often already included on restaurant bills.',
        ],
      },
      {
        heading: 'Staying connected',
        body: [
          'Local SIM cards and eSIMs are inexpensive and available at the airport arrivals hall with your passport. 4G coverage is good across most of the island.',
        ],
      },
      {
        heading: 'Everyday etiquette',
        list: [
          'Remove shoes and hats at temples and cover shoulders and knees.',
          'Never pose with your back to a Buddha statue, and don’t wear clothing or tattoos depicting the Buddha.',
          'Use your right hand to give and receive items.',
          'Ask before photographing people, especially monks.',
        ],
        body: [],
      },
    ],
    relatedDestinations: ['colombo', 'kandy'],
  },
  {
    id: 'seasons-and-weather',
    title: 'When to go: seasons and monsoons',
    summary: 'Two monsoons mean there is always a sunny coast somewhere. Here’s how to pick your region by month.',
    category: 'seasons',
    readMinutes: 4,
    updated: '2026-12-01',
    sections: [
      {
        heading: 'The two-monsoon rule',
        body: [
          'Sri Lanka has two main monsoons. The south-west (Yala) monsoon brings rain to the west and south coasts and hill country from about May to September. The north-east (Maha) monsoon wets the east and north from about October to January.',
        ],
      },
      {
        heading: 'Region by season',
        body: [],
        list: [
          'December – April: best for the west & south coasts (Galle, Mirissa, Bentota) and the hill country.',
          'May – September: best for the east coast (Trincomalee, Pasikudah, Arugam Bay).',
          'Cultural Triangle (Sigiriya, Dambulla, Polonnaruwa): reasonably good most of the year; driest from about January to September.',
          'October – November: inter-monsoon period with afternoon storms island-wide — fewer crowds and lower prices.',
        ],
      },
      {
        heading: 'Festivals worth planning around',
        body: [],
        list: [
          'Sinhala & Tamil New Year (mid-April): family celebrations; transport is busy and some businesses close.',
          'Vesak (May full moon): lanterns and pandals light up towns.',
          'Esala Perahera, Kandy (July/August): spectacular processions — book early.',
          'Nallur Festival, Jaffna (around August).',
        ],
      },
    ],
    relatedDestinations: ['mirissa', 'trincomalee', 'kandy'],
  },
  {
    id: 'getting-around',
    title: 'Getting around Sri Lanka',
    summary: 'Trains, buses, tuk-tuks and private drivers — what each is good for and what it costs in time.',
    category: 'transport',
    readMinutes: 5,
    updated: '2026-12-05',
    sections: [
      {
        heading: 'Trains',
        body: [
          'The hill-country line between Kandy, Nuwara Eliya (Nanu Oya) and Ella is a highlight in itself. Reserved seats sell out — book in advance through official channels, or arrive early for unreserved second- and third-class carriages.',
        ],
      },
      {
        heading: 'Private driver',
        body: [
          'Hiring a car with a driver is the most popular way to tour. It is comfortable, flexible and lets you stop at viewpoints. Agree on the route, daily rate, driver accommodation and fuel before you start.',
        ],
      },
      {
        heading: 'Buses and tuk-tuks',
        body: [
          'Public buses are extremely cheap and go everywhere, though they can be crowded and fast. Tuk-tuks are ideal for short hops; use metered tuk-tuks or ride-hailing apps in cities, or agree a fare before getting in.',
        ],
      },
      {
        heading: 'Realistic travel times',
        body: [
          'Roads are winding and average speeds are low — 30 to 50 km/h is typical, slower in the hills. These driving times are Google Maps’ fastest car routes (checked December 2026); allow 20–30% more for traffic, meal stops and photo breaks.',
        ],
        list: [
          'Airport → Colombo: 1 hour (38 km)',
          'Airport → Sigiriya: 3 h 25 min (146 km)',
          'Airport → Kandy: 3 h 5 min (115 km)',
          'Airport → Galle: 2 h 25 min via the expressway (159 km)',
          'Kandy → Nuwara Eliya: 3 h (96 km)',
          'Kandy → Ella: 3 h 45 min by car (135 km), or ~7 h on the scenic train',
          'Ella → Yala (Tissamaharama): 2 h (88 km)',
          'Ella → Mirissa: 3 h 15 min (174 km)',
          'Galle → Mirissa: 1 h 5 min (41 km)',
          'Colombo → Jaffna: 8 h 30 min (399 km), or ~6 h by train',
        ],
      },
    ],
    relatedDestinations: ['ella', 'kandy'],
  },
  {
    id: 'food-guide',
    title: 'A beginner’s guide to Sri Lankan food',
    summary: 'From rice & curry to kottu and hoppers — the dishes to try and how to eat them.',
    category: 'food',
    readMinutes: 5,
    updated: '2026-12-01',
    sections: [
      {
        heading: 'Must-try dishes',
        body: [],
        list: [
          'Rice & curry — rice with several small curries, sambols and papadum.',
          'Kottu roti — chopped flatbread stir-fried with vegetables, egg or meat on a hot griddle.',
          'Hoppers (appa) — bowl-shaped rice-flour pancakes; try an egg hopper with lunu miris.',
          'String hoppers — steamed rice-noodle nests for breakfast.',
          'Lamprais — Dutch-Burgher rice and curry baked in a banana leaf.',
          'Jaffna crab curry — rich, peppery and a northern speciality.',
        ],
      },
      {
        heading: 'Sweets and drinks',
        body: [],
        list: [
          'Watalappan — spiced coconut and jaggery custard.',
          'Curd and treacle — buffalo curd with kithul palm syrup.',
          'King coconut (thambili) — the perfect roadside refresher.',
          'Ceylon tea — of course.',
        ],
      },
      {
        heading: 'Tips',
        body: [
          'Food can be very spicy — say “less spicy” (Sinhala: “sær adu karanna”) when ordering. Eating with your right hand is normal and welcome. Drink bottled or filtered water.',
        ],
      },
    ],
    relatedDestinations: ['jaffna', 'colombo'],
  },
  {
    id: 'temple-etiquette',
    title: 'Temple and cultural etiquette',
    summary: 'Visit sacred sites with respect — dress, behaviour and photography rules.',
    category: 'culture',
    readMinutes: 3,
    updated: '2026-12-01',
    sections: [
      {
        heading: 'Dress',
        body: ['Wear clothing covering shoulders and knees. White or light colours are respectful at Buddhist sites. Carry socks — temple floors get very hot.'],
      },
      {
        heading: 'Behaviour',
        body: [],
        list: [
          'Remove shoes and hats before entering temple grounds.',
          'Walk clockwise around stupas.',
          'Don’t point your feet at a Buddha statue or a monk.',
          'At Hindu kovils, men may be asked to remove shirts.',
          'Women should not touch monks or hand items directly to them.',
        ],
      },
      {
        heading: 'Photography',
        body: ['Never take photos posing with your back to a Buddha statue. Flash is often prohibited inside shrines and caves.'],
      },
    ],
    relatedDestinations: ['kandy', 'anuradhapura', 'dambulla'],
  },
  {
    id: 'safety-and-health',
    title: 'Staying safe and healthy',
    summary: 'Practical advice on the sea, the sun, wildlife and common scams.',
    category: 'safety',
    readMinutes: 4,
    updated: '2026-12-01',
    sections: [
      {
        heading: 'Sea and sun',
        list: [
          'Currents can be strong out of season — swim at beaches where locals swim and heed red flags.',
          'The sun is intense; use high-SPF sunscreen and stay hydrated.',
        ],
        body: [],
      },
      {
        heading: 'Health',
        body: ['Use mosquito repellent, especially at dawn and dusk, to reduce dengue risk. Consult a travel clinic about vaccinations before departure.'],
      },
      {
        heading: 'Scams to avoid',
        list: [
          'Unofficial “guides” at tourist sites — use licensed guides.',
          'Tuk-tuk drivers steering you to commission shops.',
          'Gem deals that seem too good to be true.',
        ],
        body: [],
      },
      {
        heading: 'Emergency numbers',
        list: ['Police: 119', 'Ambulance (Suwa Seriya): 1990', 'Tourist Police (Colombo): +94 11 242 1052'],
        body: [],
      },
    ],
  },
];

export const guideById = (id: string) => GUIDES.find((g) => g.id === id);
