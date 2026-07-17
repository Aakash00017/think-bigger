// Central registry of hotlinked Unsplash images used across the site.
// Keeping ids + alt text here means a broken/changed hotlink is a one-file fix.
export const IMAGES = {
  heroStarfield: {
    id: 'photo-1446776653964-20c1d3a81b06',
    alt: 'Dense starfield and Milky Way over a dark horizon, evoking the vastness of space',
  },
  earthFromSpace: {
    id: 'photo-1451187580459-43490279c0fa',
    alt: 'View of Earth from space, blue oceans and clouds against the black of space',
  },
  spacexLaunch: {
    id: 'photo-1541185933-ef5d8ed016c2',
    alt: 'Rocket launching from a pad with a bright exhaust trail against the sky',
  },
  spacexRocket: {
    id: 'photo-1541873676-a18131494184',
    alt: 'Close-up of a rocket booster standing on a launch pad',
  },
  spacexNightLaunch: {
    id: 'photo-1517976487492-5750f3195933',
    alt: 'Rocket launch at night lighting up the sky with a fiery trail',
  },
  teslaInterior: {
    id: 'photo-1560958089-b8a1929cea89',
    alt: 'Minimalist electric vehicle dashboard with a large center touchscreen',
  },
  teslaCharging: {
    id: 'photo-1617788138017-80ad40651399',
    alt: 'Electric vehicle charging port connected to a charging cable at night',
  },
  teslaRoad: {
    id: 'photo-1553440569-bcc63803a83d',
    alt: 'Sleek electric car driving on an open highway at dusk',
  },
  neuralinkBrain: {
    id: 'photo-1559757148-5c350d0d3c56',
    alt: 'Abstract illuminated network resembling neurons and synapses',
  },
  neuralinkCircuit: {
    id: 'photo-1507413245164-6160d8298b31',
    alt: 'Glowing brain-like network of interconnected nodes and pathways',
  },
  boringTunnel: {
    id: 'photo-1544620347-c4fd4a3d5957',
    alt: 'Illuminated underground tunnel stretching into the distance',
  },
  boringUnderground: {
    id: 'photo-1516339901601-2e1b62dc0c45',
    alt: 'Concrete tunnel interior lit by rows of overhead lights',
  },
  xaiCircuit: {
    id: 'photo-1518770660439-4636190af475',
    alt: 'Macro shot of a glowing circuit board representing artificial intelligence hardware',
  },
  xaiNetwork: {
    id: 'photo-1620712943543-bcc4688e7485',
    alt: 'Abstract digital network visualization symbolizing artificial intelligence',
  },
  futureMars: {
    id: 'photo-1614728263952-84ea256f9679',
    alt: 'Reddish, rocky Mars-like landscape under a dim sky',
  },
  futureCity: {
    id: 'photo-1516571748831-5d81767b788d',
    alt: 'Futuristic city skyline illuminated at night',
  },
};

export function getUnsplashUrl(imageKey, { w = 1200, q = 80 } = {}) {
  const image = IMAGES[imageKey];
  if (!image) return '';
  return `https://images.unsplash.com/${image.id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
