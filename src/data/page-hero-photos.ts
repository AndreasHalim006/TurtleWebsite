import type { FsgPhoto } from './fsg-media';
import aboutPhoto from '../images/fsg26/RrVMnCc-20260811_09-49-47_9860_seizinger.jpg';
import teamPhoto from '../images/fsg26/44D8HNC-20260813_17-33-33_0458_grobe.jpg';
import subteamsPhoto from '../images/fsg26/jxKTp85-20260814_11-22-24_5211_seizinger.jpg';
import carsPhoto from '../images/fsg26/Nm3VZrx-20260812_16-20-57_2212_seizinger.jpg';
import sponsorsPhoto from '../images/fsg26/TsSMnd4-20260816_12-54-33_2038_vanstokkom.jpg';

export interface PageHeroPhoto extends FsgPhoto {
  position: string;
  mobilePosition: string;
}

// Hero-only selections: changing these does not change photos inside page sections.
export const pageHeroPhotos = {
  about: { image: aboutPhoto, alt: "Rhea in the garage at Formula Student Germany 2026.", credit: "©FSG / Paul Seizinger", source: "https://media.formulastudent.de/2026/Hockenheim/20260811-Tuesday/i-RrVMnCc", position: "55% 55%", mobilePosition: "60% 50%" },
  team: { image: teamPhoto, alt: "Aristurtle team members gathered around their car at Hockenheim.", credit: "©FSG / Axel Grobe", source: "https://media.formulastudent.de/2026/Hockenheim/20260813-Thursday/i-44D8HNC", position: "50% 55%", mobilePosition: "50% 50%" },
  subteams: { image: subteamsPhoto, alt: "Aristurtle team members preparing the car in the dynamic area.", credit: "©FSG / Paul Seizinger", source: "https://media.formulastudent.de/2026/Hockenheim/20260814-Friday/i-jxKTp85", position: "50% 50%", mobilePosition: "55% 55%" },
  cars: { image: carsPhoto, alt: "Aristurtle car being moved in the Hockenheim dynamic area.", credit: "©FSG / Paul Seizinger", source: "https://media.formulastudent.de/2026/Hockenheim/20260812-Wednesday/i-Nm3VZrx", position: "50% 55%", mobilePosition: "65% 55%" },
  sponsors: { image: sponsorsPhoto, alt: "Aristurtle race car with partner logos on its livery during competition.", credit: "©FSG / Ronja van Stokkom", source: "https://media.formulastudent.de/2026/Hockenheim/20260816-Sunday/i-TsSMnd4", position: "60% 55%", mobilePosition: "75% 65%" },
} satisfies Record<string, PageHeroPhoto>;
