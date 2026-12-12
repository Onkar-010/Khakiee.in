export interface ServiceOffering {
  number: string;
  id: string;
  title: string;
  inquiryCategory: string;
  description: string;
  capabilities: string[];
  ctaLabel: string;
}

export const servicesData: ServiceOffering[] = [
  {
    number: "01",
    id: "custom-beat-production",
    title: "CUSTOM BEAT PRODUCTION",
    inquiryCategory: "Beat Production",
    description:
      "Exclusive beats and instrumentals tailored to artists and creative projects.",
    capabilities: [
      "Marathi Hip-Hop",
      "Desi Hip-Hop",
      "Boom-Bap",
      "Trap",
      "Breakbeats",
      "Indian folk-inspired fusion",
    ],
    ctaLabel: "REQUEST CUSTOM BEAT",
  },
  {
    number: "02",
    id: "mixing-mastering",
    title: "MIXING & MASTERING",
    inquiryCategory: "Mixing & Mastering",
    description:
      "Professional audio mixing and mastering for independent artists and music projects.",
    capabilities: [
      "Vocal mixing",
      "Instrumental mixing",
      "Track balancing",
      "Audio processing",
      "Mastering",
    ],
    ctaLabel: "DISCUSS YOUR PROJECT",
  },
  {
    number: "03",
    id: "dance-choreography-beats",
    title: "DANCE & CHOREOGRAPHY BEATS",
    inquiryCategory: "Dance / Breakbeat Production",
    description:
      "Custom instrumentals and breakbeats built for movement, rhythm control, and live impact.",
    capabilities: [
      "Popping",
      "Street dance",
      "Dance battles",
      "Choreography",
      "Performance events",
    ],
    ctaLabel: "COLLABORATE",
  },
];
