import type { Destination } from './types';
import { PHOTOS } from './photos';
import { STAY_PRICES } from './prices';

/**
 * Editorial destination data. Coordinates are approximate town / site centres.
 * Entry fees and opening hours change often, so they are intentionally kept in
 * tips as guidance rather than as hard numbers.
 */
export const DESTINATIONS: Destination[] = [
  {
    id: 'sigiriya',
    name: { en: 'Sigiriya', si: 'සීගිරිය', ta: 'சிகிரியா' },
    province: 'Central',
    categories: ['heritage', 'nature'],
    tagline: 'The 5th-century Lion Rock fortress',
    summary:
      'A royal citadel built atop a 200-metre granite rock, with frescoes, mirror wall and sweeping views over the Cultural Triangle.',
    description: [
      'Sigiriya rises abruptly from the plains of the Cultural Triangle. King Kashyapa built his palace on its summit in the 5th century, surrounding the base with symmetrical water gardens, boulder gardens and moats.',
      'The climb passes the famous painted maidens frescoes, the polished Mirror Wall covered in ancient graffiti and the giant lion paws that once formed a gateway to the summit.',
    ],
    coords: { lat: 7.957, lng: 80.7603 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    recommendedDays: 2,
    popularity: 5,
    unesco: true,
    highlights: ['Summit palace ruins', 'Sigiriya frescoes', 'Water gardens', 'Pidurangala sunrise'],
    attractions: [
      { name: 'Lion Rock summit', type: 'sight', description: 'About 1,200 steps to the palace foundations and 360° views.' },
      { name: 'Pidurangala Rock', type: 'viewpoint', description: 'A shorter, rougher climb with the best view of Sigiriya itself, ideal at sunrise.' },
      { name: 'Sigiriya Museum', type: 'sight', description: 'Context on the site’s history and excavations, near the ticket office.' },
      { name: 'Village safari', type: 'experience', description: 'Bullock-cart ride, catamaran across a tank and a home-cooked lunch.' },
    ],
    tips: [
      'Start the climb at opening time to avoid heat and crowds.',
      'Carry water; there is little shade on the upper stairs.',
      'Buy tickets only at the official counter; prices differ for foreign and local visitors.',
    ],
  },
  {
    id: 'kandy',
    name: { en: 'Kandy', si: 'මහනුවර', ta: 'கண்டி' },
    province: 'Central',
    categories: ['heritage', 'city'],
    tagline: 'Last royal capital and home of the Sacred Tooth Relic',
    summary:
      'A lakeside hill city and the cultural heart of Sri Lanka, home to the Temple of the Sacred Tooth Relic and the Esala Perahera.',
    description: [
      'Kandy was the capital of the last Sinhalese kingdom until 1815. The Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) beside Kandy Lake is one of the most important Buddhist sites in the world.',
      'Each July or August the Esala Perahera fills the streets with dancers, drummers and decorated elephants. Outside the city lie spice gardens, tea estates and the Royal Botanic Gardens at Peradeniya.',
    ],
    coords: { lat: 7.2936, lng: 80.6413 },
    bestMonths: [1, 2, 3, 4, 7, 8, 12],
    recommendedDays: 2,
    popularity: 5,
    unesco: true,
    highlights: ['Temple of the Tooth', 'Kandy Lake walk', 'Peradeniya Botanic Gardens', 'Kandyan dance show'],
    attractions: [
      { name: 'Sri Dalada Maligawa', type: 'sight', description: 'Attend the evening puja to hear the drummers and see the inner shrine.' },
      { name: 'Royal Botanic Gardens, Peradeniya', type: 'sight', description: 'Orchid house, giant bamboo and a famous avenue of royal palms.' },
      { name: 'Bahiravokanda Vihara Buddha', type: 'viewpoint', description: 'Hilltop statue overlooking the whole city.' },
      { name: 'Kandyan cultural show', type: 'experience', description: 'Evening performance of traditional dance and fire-walking.' },
    ],
    tips: [
      'Cover shoulders and knees and remove shoes and hats at the temple.',
      'Book accommodation months ahead if visiting during the Esala Perahera.',
      'The Kandy–Ella train is one of the world’s most scenic rail journeys — reserve seats early.',
    ],
  },
  {
    id: 'ella',
    name: { en: 'Ella', si: 'ඇල්ල', ta: 'எல்ல' },
    province: 'Uva',
    categories: ['hills', 'nature'],
    tagline: 'Tea-country village of hikes and viewpoints',
    summary:
      'A laid-back mountain village surrounded by tea estates, waterfalls and easy hikes, famous for the Nine Arches Bridge.',
    description: [
      'Ella sits at the edge of the hill country with views through the Ella Gap all the way to the southern plains on a clear day.',
      'Short, rewarding hikes lead up Little Adam’s Peak and Ella Rock, while trains roll across the colonial-era Nine Arches Bridge several times a day.',
    ],
    coords: { lat: 6.8667, lng: 81.0466 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    recommendedDays: 3,
    popularity: 5,
    highlights: ['Nine Arches Bridge', 'Little Adam’s Peak', 'Ella Rock', 'Ravana Falls'],
    attractions: [
      { name: 'Nine Arches Bridge', type: 'sight', description: 'Stone viaduct in the jungle; check train times to see one cross.' },
      { name: 'Little Adam’s Peak', type: 'viewpoint', description: 'An easy 45-minute walk through tea to a panoramic ridge.' },
      { name: 'Ella Rock', type: 'activity', description: 'A longer half-day hike; go with a guide or a good offline map.' },
      { name: 'Tea factory tour', type: 'experience', description: 'See leaf turned into black tea and taste fresh brews.' },
    ],
    tips: [
      'Mornings are clearest; afternoon cloud and showers are common.',
      'Bring a light jacket — evenings are cool.',
      'Stay a few minutes outside the main street for quieter nights and better views.',
    ],
  },
  {
    id: 'nuwara-eliya',
    name: { en: 'Nuwara Eliya', si: 'නුවරඑළිය', ta: 'நுவரெலியா' },
    province: 'Central',
    categories: ['hills'],
    tagline: '“Little England” in the clouds',
    summary:
      'Sri Lanka’s highest town, with colonial bungalows, rolling tea estates, a cool climate and Lake Gregory.',
    description: [
      'At around 1,900 m, Nuwara Eliya was a favourite retreat of British planters, and its mock-Tudor post office, golf course and racecourse still recall that era.',
      'The surrounding slopes are carpeted with tea; many estates offer factory tours and tastings. It is also the base for visiting Horton Plains.',
    ],
    coords: { lat: 6.9497, lng: 80.7891 },
    bestMonths: [1, 2, 3, 4, 8],
    recommendedDays: 2,
    popularity: 4,
    highlights: ['Tea estates', 'Lake Gregory', 'Gregory’s colonial town', 'Seetha Amman Temple'],
    attractions: [
      { name: 'Pedro Tea Estate', type: 'experience', description: 'One of the oldest working tea factories, close to town.' },
      { name: 'Lake Gregory', type: 'sight', description: 'Boating, pony rides and lakeside walks.' },
      { name: 'Victoria Park', type: 'sight', description: 'Well-kept flower gardens, at their best from February to May.' },
      { name: 'Strawberry farms', type: 'food', description: 'Fresh strawberries and desserts in the cool highlands.' },
    ],
    tips: [
      'Temperatures can drop below 10°C at night; pack warm layers.',
      'April is festive (Sinhala & Tamil New Year season) and very busy.',
    ],
  },
  {
    id: 'galle',
    name: { en: 'Galle Fort', si: 'ගාල්ල කොටුව', ta: 'காலி கோட்டை' },
    province: 'Southern',
    categories: ['heritage', 'beach'],
    tagline: 'A living colonial fort on the ocean',
    summary:
      'A UNESCO-listed walled town of Dutch-era streets, boutique cafés, galleries and ramparts made for sunset walks.',
    description: [
      'First fortified by the Portuguese and expanded by the Dutch in the 17th century, Galle Fort is one of the best-preserved colonial sea fortresses in Asia.',
      'Inside the walls, families still live alongside churches, mosques, museums, lighthouse and craft shops. The ramparts are the place to be at sunset.',
    ],
    coords: { lat: 6.0267, lng: 80.217 },
    bestMonths: [11, 12, 1, 2, 3, 4],
    recommendedDays: 2,
    popularity: 5,
    unesco: true,
    highlights: ['Rampart sunset walk', 'Galle Lighthouse', 'Dutch Reformed Church', 'Boutique cafés'],
    attractions: [
      { name: 'Fort ramparts', type: 'viewpoint', description: 'Walk the full circuit of the walls in about an hour.' },
      { name: 'National Maritime Museum', type: 'sight', description: 'Shipwrecks and seafaring history in an old Dutch warehouse.' },
      { name: 'Jungle Beach & Unawatuna', type: 'activity', description: 'Swimming and snorkelling a short tuk-tuk ride away.' },
      { name: 'Lace & gem workshops', type: 'experience', description: 'Traditional crafts of the south coast.' },
    ],
    tips: ['Walk the fort early or late — midday sun on the stone is intense.', 'Combine with nearby beaches for a relaxed base.'],
  },
  {
    id: 'mirissa',
    name: { en: 'Mirissa', si: 'මිරිස්ස', ta: 'மிரிஸ்ஸ' },
    province: 'Southern',
    categories: ['beach', 'wildlife'],
    tagline: 'Palm-fringed bay and blue-whale watching',
    summary:
      'A crescent beach with surf, seafood and sunset viewpoints — and one of the best places in the world to see blue whales.',
    description: [
      'Mirissa’s golden bay is lined with guesthouses and beach restaurants. Coconut Tree Hill and Parrot Rock are its signature viewpoints.',
      'From roughly November to April, boats head out at dawn to find blue whales, sperm whales and spinner dolphins off the continental shelf.',
    ],
    coords: { lat: 5.9483, lng: 80.4716 },
    bestMonths: [11, 12, 1, 2, 3, 4],
    recommendedDays: 3,
    popularity: 5,
    highlights: ['Whale watching', 'Coconut Tree Hill', 'Secret Beach', 'Seafood dinners'],
    attractions: [
      { name: 'Whale-watching tour', type: 'activity', description: 'Choose operators that follow responsible-watching guidelines.' },
      { name: 'Coconut Tree Hill', type: 'viewpoint', description: 'Iconic palm-covered headland, best at sunset.' },
      { name: 'Secret Beach', type: 'sight', description: 'A small sheltered cove for calm-day swimming.' },
      { name: 'Beachfront seafood', type: 'food', description: 'Pick your catch and have it grilled on the sand.' },
    ],
    tips: [
      'Seas are rough from May to October; swim only where locals do and watch for red flags.',
      'Take motion-sickness tablets before a whale-watching trip.',
    ],
  },
  {
    id: 'yala',
    name: { en: 'Yala National Park', si: 'යාල ජාතික වනෝද්‍යානය', ta: 'யால தேசிய பூங்கா' },
    province: 'Southern',
    categories: ['wildlife', 'nature'],
    tagline: 'Leopards, elephants and lagoons',
    summary:
      'Sri Lanka’s most famous national park, known for one of the highest leopard densities in the world.',
    description: [
      'Yala’s scrub jungle, rocky outcrops and coastal lagoons shelter leopards, sloth bears, elephants, crocodiles and a huge variety of birds.',
      'Safaris run in the early morning and afternoon. Block 1 is the most visited; quieter blocks and the adjoining Kumana park reward patience.',
    ],
    coords: { lat: 6.3725, lng: 81.5185 },
    bestMonths: [2, 3, 4, 5, 6, 7, 8],
    recommendedDays: 2,
    popularity: 5,
    highlights: ['Leopard safari', 'Sloth bears', 'Birdlife', 'Sithulpawwa rock temple'],
    attractions: [
      { name: 'Morning jeep safari', type: 'activity', description: 'Enter at gate opening for the best chance of big cats.' },
      { name: 'Sithulpawwa Rajamaha Viharaya', type: 'sight', description: 'Ancient hermitage on a rock in the park’s buffer zone.' },
      { name: 'Kirinda', type: 'sight', description: 'Seaside temple on a boulder near the park.' },
    ],
    tips: [
      'Parts of the park usually close for a few weeks around September–October during the dry season — check before booking.',
      'Choose drivers who keep a respectful distance and don’t crowd animals.',
    ],
  },
  {
    id: 'udawalawe',
    name: { en: 'Udawalawe', si: 'උඩවළව', ta: 'உடவளவை' },
    province: 'Sabaragamuwa',
    categories: ['wildlife'],
    tagline: 'Elephants in open grassland',
    summary:
      'Almost-guaranteed sightings of wild Asian elephants, plus the Elephant Transit Home that rehabilitates orphaned calves.',
    description: [
      'Built around the Udawalawe reservoir, the park’s open grasslands make elephants easy to spot, often in large family herds.',
      'At the Elephant Transit Home, orphaned calves are raised and later released back into the wild — feeding times are open to visitors.',
    ],
    coords: { lat: 6.474, lng: 80.8987 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    recommendedDays: 1,
    popularity: 4,
    highlights: ['Elephant safari', 'Elephant Transit Home', 'Water buffalo & raptors'],
    attractions: [
      { name: 'Half-day safari', type: 'activity', description: 'Elephants, crocodiles, peacocks and eagles in open terrain.' },
      { name: 'Elephant Transit Home', type: 'experience', description: 'Watch calves being fed at scheduled times.' },
    ],
    tips: ['A convenient stop between the hill country and the south coast.'],
  },
  {
    id: 'anuradhapura',
    name: { en: 'Anuradhapura', si: 'අනුරාධපුරය', ta: 'அனுராதபுரம்' },
    province: 'North Central',
    categories: ['heritage'],
    tagline: 'Sacred city of giant stupas',
    summary:
      'Sri Lanka’s first great capital, with colossal dagobas, monastery ruins and the sacred Sri Maha Bodhi tree.',
    description: [
      'For over a thousand years Anuradhapura was the political and religious centre of the island. Its stupas rank among the largest brick structures of the ancient world.',
      'The Sri Maha Bodhi, grown from a cutting of the tree under which the Buddha attained enlightenment, is one of the oldest documented trees on earth.',
    ],
    coords: { lat: 8.3114, lng: 80.4037 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    recommendedDays: 2,
    popularity: 4,
    unesco: true,
    highlights: ['Sri Maha Bodhi', 'Ruwanwelisaya', 'Jetavanaramaya', 'Mihintale'],
    attractions: [
      { name: 'Ruwanwelisaya', type: 'sight', description: 'Gleaming white stupa encircled by a wall of elephants.' },
      { name: 'Jetavanaramaya', type: 'sight', description: 'Once the third-tallest structure in the ancient world.' },
      { name: 'Mihintale', type: 'viewpoint', description: 'Where Buddhism was introduced to Sri Lanka; climb for sunset.' },
      { name: 'Cycle the ruins', type: 'activity', description: 'The site is spread out — a bicycle is the best way to explore.' },
    ],
    tips: ['Wear white or light clothing at sacred sites; carry socks for hot stone.', 'Poson Poya (June) draws large pilgrim crowds.'],
  },
  {
    id: 'polonnaruwa',
    name: { en: 'Polonnaruwa', si: 'පොළොන්නරුව', ta: 'பொலன்னறுவை' },
    province: 'North Central',
    categories: ['heritage'],
    tagline: 'Medieval capital of carved stone',
    summary:
      'Compact, well-preserved ruins of the 11th–13th century capital, crowned by the rock-cut Buddhas of Gal Vihara.',
    description: [
      'Polonnaruwa flourished under King Parakramabahu I, who built the vast Parakrama Samudra reservoir that still irrigates the region.',
      'Palaces, audience halls, the circular Vatadage and the serene Gal Vihara statues make it one of the easiest ancient cities to explore in a day.',
    ],
    coords: { lat: 7.9403, lng: 81.0188 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    recommendedDays: 1,
    popularity: 4,
    unesco: true,
    highlights: ['Gal Vihara', 'Quadrangle & Vatadage', 'Royal Palace', 'Parakrama Samudra'],
    attractions: [
      { name: 'Gal Vihara', type: 'sight', description: 'Four Buddha figures carved from a single granite face.' },
      { name: 'The Quadrangle', type: 'sight', description: 'Densest cluster of monuments including the Vatadage.' },
      { name: 'Minneriya safari', type: 'activity', description: 'Nearby park famous for “The Gathering” of elephants (around Aug–Sep).' },
    ],
    tips: ['Rent a bicycle and start early; the site closes in the evening.'],
  },
  {
    id: 'dambulla',
    name: { en: 'Dambulla Cave Temple', si: 'දඹුල්ල ලෙන් විහාරය', ta: 'தம்புள்ளை குகைக் கோயில்' },
    province: 'Central',
    categories: ['heritage'],
    tagline: 'Five painted caves of Buddhist art',
    summary:
      'A cave monastery with 150+ Buddha statues and ceilings covered in vivid murals, used as a temple for over 2,000 years.',
    description: [
      'Set in a huge granite outcrop, the Royal Rock Temple is the best-preserved cave-temple complex in Sri Lanka.',
      'Murals spanning centuries cover around 2,100 square metres of rock, depicting the life of the Buddha and the island’s history.',
    ],
    coords: { lat: 7.8567, lng: 80.6492 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    recommendedDays: 1,
    popularity: 4,
    unesco: true,
    highlights: ['Painted cave ceilings', 'Reclining Buddha', 'View over the plains'],
    attractions: [
      { name: 'Cave II – Maharaja Vihara', type: 'sight', description: 'The largest and most richly painted cave.' },
      { name: 'Dambulla wholesale market', type: 'experience', description: 'The island’s busiest produce market.' },
    ],
    tips: ['Easily combined with Sigiriya on the same day.', 'Shoes are left at the entrance — go early before the stone heats up.'],
  },
  {
    id: 'trincomalee',
    name: { en: 'Trincomalee', si: 'ත්‍රිකුණාමලය', ta: 'திருகோணமலை' },
    province: 'Eastern',
    categories: ['beach', 'heritage'],
    tagline: 'Deep harbour, white sand and Koneswaram',
    summary:
      'East-coast port town with powder-white beaches at Nilaveli and Uppuveli, coral reefs and the clifftop Koneswaram Temple.',
    description: [
      'Trincomalee’s natural harbour is one of the deepest in the world. Above it stands Koneswaram, a revered Hindu temple on Swami Rock.',
      'North of town, Uppuveli and Nilaveli beaches are calm and clear during the east-coast season, with snorkelling trips to Pigeon Island.',
    ],
    coords: { lat: 8.5874, lng: 81.2152 },
    bestMonths: [5, 6, 7, 8, 9],
    recommendedDays: 3,
    popularity: 4,
    highlights: ['Pigeon Island snorkelling', 'Koneswaram Temple', 'Nilaveli beach', 'Fort Frederick'],
    attractions: [
      { name: 'Pigeon Island National Park', type: 'activity', description: 'Reef fish, turtles and blacktip reef sharks.' },
      { name: 'Koneswaram Temple', type: 'sight', description: 'Clifftop Hindu temple with sea views.' },
      { name: 'Marble Beach', type: 'sight', description: 'Calm, clear water in a sheltered bay.' },
    ],
    tips: ['The east coast is best from May to September, when the south-west is wet.'],
  },
  {
    id: 'arugam-bay',
    name: { en: 'Arugam Bay', si: 'ආරුගම් බොක්ක', ta: 'அறுகம் குடா' },
    province: 'Eastern',
    categories: ['beach'],
    tagline: 'Sri Lanka’s surf capital',
    summary:
      'A relaxed surf town with world-class right-hand point breaks, lagoon safaris and a friendly backpacker scene.',
    description: [
      'From roughly April to October, consistent swells turn Arugam Bay into one of Asia’s best-known surf spots, with breaks for every level.',
      'Lagoons nearby hide crocodiles and elephants, and Kumana National Park lies to the south.',
    ],
    coords: { lat: 6.8406, lng: 81.8368 },
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    recommendedDays: 3,
    popularity: 4,
    highlights: ['Main Point surf', 'Whisky Point', 'Pottuvil lagoon', 'Kumana National Park'],
    attractions: [
      { name: 'Surf lessons', type: 'activity', description: 'Beginner-friendly breaks at Baby Point and Whisky Point.' },
      { name: 'Pottuvil lagoon safari', type: 'experience', description: 'Mangroves, birds and maybe an elephant at dusk.' },
      { name: 'Muhudu Maha Viharaya', type: 'sight', description: 'Ancient temple ruins on the beach.' },
    ],
    tips: ['Many businesses close in the off-season (Nov–Mar).'],
  },
  {
    id: 'jaffna',
    name: { en: 'Jaffna', si: 'යාපනය', ta: 'யாழ்ப்பாணம்' },
    province: 'Northern',
    categories: ['heritage', 'city'],
    tagline: 'Tamil culture, temples and island hopping',
    summary:
      'The cultural capital of the Tamil north, with grand Hindu kovils, a Dutch fort, distinctive cuisine and quiet islands.',
    description: [
      'Jaffna has a character all its own: colourful temples, palmyra palms, a unique dialect and a spicy, seafood-rich cuisine.',
      'Nallur Kandaswamy Kovil hosts a spectacular festival around August, and ferries reach the islands of Nainativu and Delft.',
    ],
    coords: { lat: 9.6615, lng: 80.0255 },
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    recommendedDays: 2,
    popularity: 3,
    highlights: ['Nallur Kandaswamy Kovil', 'Jaffna Fort', 'Nainativu Island', 'Jaffna crab curry'],
    attractions: [
      { name: 'Nallur Kandaswamy Kovil', type: 'sight', description: 'Golden-towered temple; men remove shirts before entering.' },
      { name: 'Jaffna Fort', type: 'sight', description: 'Star-shaped Dutch fortress by the lagoon.' },
      { name: 'Nainativu', type: 'experience', description: 'Island sacred to both Hindus and Buddhists.' },
      { name: 'Jaffna cuisine', type: 'food', description: 'Try crab curry, odiyal kool and palmyra treats.' },
    ],
    tips: ['Reachable by train from Colombo or by domestic flight.', 'Dress modestly; the north is more conservative.'],
  },
  {
    id: 'adams-peak',
    name: { en: 'Adam’s Peak (Sri Pada)', si: 'ශ්‍රී පාදය', ta: 'சிவனொளிபாத மலை' },
    province: 'Sabaragamuwa',
    categories: ['hills', 'nature'],
    tagline: 'A night pilgrimage to the sunrise',
    summary:
      'A sacred 2,243 m peak climbed overnight by pilgrims of several faiths to watch sunrise and the mountain’s triangular shadow.',
    description: [
      'Sri Pada is revered by Buddhists, Hindus, Muslims and Christians. Thousands of steps lit by lamps lead to the summit shrine.',
      'Climbers typically start around 2 a.m. from Dalhousie to reach the top for sunrise, when the peak casts a perfect shadow across the clouds.',
    ],
    coords: { lat: 6.8096, lng: 80.4994 },
    bestMonths: [12, 1, 2, 3, 4, 5],
    recommendedDays: 1,
    popularity: 4,
    highlights: ['Sunrise from the summit', 'Shadow of the peak', 'Pilgrim atmosphere'],
    attractions: [
      { name: 'Hatton–Dalhousie trail', type: 'activity', description: 'About 5,000+ steps; allow 3–4 hours up.' },
      { name: 'Summit shrine', type: 'sight', description: 'The sacred footprint shrine at the top.' },
    ],
    tips: [
      'The pilgrimage season runs from Unduvap Poya (December) to Vesak Poya (May). Outside it, the path lights and stalls are off.',
      'Bring warm clothes for the summit and a torch.',
    ],
  },
  {
    id: 'horton-plains',
    name: { en: 'Horton Plains', si: 'හෝර්ටන් තැන්න', ta: 'ஹோர்டன் சமவெளி' },
    province: 'Central',
    categories: ['nature', 'hills'],
    tagline: 'Cloud forest and World’s End',
    summary:
      'A high plateau of grassland and cloud forest ending abruptly at World’s End, an 870 m cliff.',
    description: [
      'Horton Plains National Park is part of the UNESCO-listed Central Highlands. A 9 km loop trail passes Baker’s Falls, Mini World’s End and World’s End.',
      'Go early — mist usually closes over the escarpment by late morning.',
    ],
    coords: { lat: 6.802, lng: 80.8069 },
    bestMonths: [1, 2, 3, 4],
    recommendedDays: 1,
    popularity: 4,
    unesco: true,
    highlights: ['World’s End', 'Baker’s Falls', 'Sambar deer', 'Endemic birds'],
    attractions: [
      { name: 'World’s End loop', type: 'activity', description: '9 km circular walk, about 3 hours.' },
      { name: 'Baker’s Falls', type: 'sight', description: 'Pretty waterfall on the loop trail.' },
    ],
    tips: ['Plastic is checked at the gate; carry reusable bottles.', 'Leave Nuwara Eliya or Ohiya before dawn.'],
  },
  {
    id: 'colombo',
    name: { en: 'Colombo', si: 'කොළඹ', ta: 'கொழும்பு' },
    province: 'Western',
    categories: ['city'],
    tagline: 'Commercial capital by the sea',
    summary:
      'Sri Lanka’s largest city mixes colonial architecture, bustling bazaars, temples, rooftop bars and the seafront Galle Face Green.',
    description: [
      'Most international visitors arrive via Bandaranaike International Airport, about an hour north of Colombo.',
      'Explore the Pettah markets, Gangaramaya Temple, the National Museum and the restored Dutch Hospital, then watch the sun set over Galle Face Green.',
    ],
    coords: { lat: 6.9271, lng: 79.8612 },
    bestMonths: [12, 1, 2, 3, 4],
    recommendedDays: 1,
    popularity: 4,
    highlights: ['Galle Face Green', 'Gangaramaya Temple', 'Pettah markets', 'National Museum'],
    attractions: [
      { name: 'Pettah', type: 'experience', description: 'Chaotic, colourful bazaar district and the Red Mosque.' },
      { name: 'Gangaramaya Temple', type: 'sight', description: 'Eclectic temple and museum by Beira Lake.' },
      { name: 'Galle Face street food', type: 'food', description: 'Isso wade (prawn fritters) by the sea at sunset.' },
      { name: 'Dutch Hospital Precinct', type: 'food', description: 'Restored colonial building of restaurants and bars.' },
    ],
    tips: ['Use metered tuk-tuks or ride-hailing apps for fair prices.'],
  },
  {
    id: 'sinharaja',
    name: { en: 'Sinharaja Forest Reserve', si: 'සිංහරාජ වනාන්තරය', ta: 'சிங்கராஜ வனம்' },
    province: 'Sabaragamuwa',
    categories: ['nature', 'wildlife'],
    tagline: 'Last great lowland rainforest',
    summary:
      'A UNESCO-listed tropical rainforest rich in endemic birds, reptiles and plants, explored on guided treks.',
    description: [
      'Sinharaja protects the country’s largest remaining stretch of primary lowland rainforest. A large share of its trees and birds are found nowhere else.',
      'Mixed-species bird flocks, purple-faced langurs and colourful lizards reward early starts with a local guide.',
    ],
    coords: { lat: 6.4, lng: 80.5 },
    bestMonths: [1, 2, 3, 4, 8, 9],
    recommendedDays: 1,
    popularity: 3,
    unesco: true,
    highlights: ['Endemic birding', 'Guided rainforest trek', 'Waterfalls'],
    attractions: [
      { name: 'Kudawa entrance treks', type: 'activity', description: 'Guided walks of 3–6 hours.' },
      { name: 'Birdwatching', type: 'experience', description: 'Sri Lanka blue magpie, junglefowl and more.' },
    ],
    tips: ['Leech socks are essential, especially after rain.'],
  },
  {
    id: 'bentota',
    name: { en: 'Bentota', si: 'බෙන්තොට', ta: 'பெந்தோட்டை' },
    province: 'Southern',
    categories: ['beach'],
    tagline: 'Resort beaches and river safaris',
    summary:
      'A long golden beach backed by resorts, with water sports, turtle hatcheries and mangrove river trips.',
    description: [
      'Bentota is one of the easiest beach escapes from Colombo or the airport, with calm-season swimming and plenty of water sports.',
      'The Bentota River winds through mangroves, and Geoffrey Bawa’s Lunuganga garden lies nearby.',
    ],
    coords: { lat: 6.421, lng: 79.996 },
    bestMonths: [11, 12, 1, 2, 3, 4],
    recommendedDays: 2,
    popularity: 3,
    highlights: ['Madu / Bentota river safari', 'Lunuganga', 'Turtle hatchery', 'Water sports'],
    attractions: [
      { name: 'Bentota river safari', type: 'activity', description: 'Boat trip through mangroves and lagoons.' },
      { name: 'Lunuganga', type: 'sight', description: 'Geoffrey Bawa’s country estate and garden.' },
      { name: 'Kosgoda turtle hatchery', type: 'experience', description: 'Choose conservation-focused hatcheries.' },
    ],
    tips: ['Great first or last stop near the airport.'],
  },
  {
    id: 'pasikudah',
    name: { en: 'Pasikudah', si: 'පාසිකුඩා', ta: 'பாசிக்குடா' },
    province: 'Eastern',
    categories: ['beach'],
    tagline: 'Shallow turquoise lagoon',
    summary:
      'A wide, reef-protected bay where you can wade hundreds of metres out in warm, shallow water.',
    description: [
      'Pasikudah and neighbouring Kalkudah offer some of the calmest swimming in the country during the east-coast season.',
      'It’s a short drive from Batticaloa, with its Dutch fort and lagoon.',
    ],
    coords: { lat: 7.9298, lng: 81.561 },
    bestMonths: [5, 6, 7, 8, 9],
    recommendedDays: 2,
    popularity: 3,
    highlights: ['Calm shallow bay', 'Kalkudah beach', 'Batticaloa fort'],
    attractions: [
      { name: 'Pasikudah bay', type: 'sight', description: 'Ideal for families and non-swimmers.' },
      { name: 'Batticaloa lagoon', type: 'experience', description: 'Listen for the “singing fish” on still nights.' },
    ],
    tips: ['Pair with Polonnaruwa or Trincomalee.'],
  },
];

// Attach photos and price guides kept in their own (generated / sampled) data files.
DESTINATIONS.forEach((d) => {
  d.photos ??= PHOTOS[d.id];
  d.stay ??= STAY_PRICES[d.id];
});

export const destinationById = (id: string): Destination | undefined =>
  DESTINATIONS.find((d) => d.id === id);

/** Main international gateway: Bandaranaike International Airport (Katunayake). */
export const AIRPORT = { id: 'airport', lat: 7.1808, lng: 79.8841 };
