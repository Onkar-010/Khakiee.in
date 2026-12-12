/** @format */

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string | null;
  status: "verified" | "pending_url";
  note?: string;
}

export interface ArtistProfile {
  name: string;
  alias: string;
  location: string;
  roles: string[];
  genres: string[];
  positioning: string;
  hero: {
    headline: string;
    subheadline: string;
    supportingText: string;
    image: {
      src: string;
      alt: string;
    };
  };
  about: {
    heading: string;
    paragraphs: string[];
    philosophy: string[];
    influences: string[];
    portrait: {
      src: string | null;
      alt: string;
      placeholderLabel: string;
    };
    extendedBioPlaceholder: string;
    milestonesPlaceholder: string;
  };
  socials: SocialLink[];
}

export const artistProfile: ArtistProfile = {
  name: "KHAKIEE",
  alias: "Khakiee Funk",
  location: "Pune, Maharashtra — Marathi Underground",
  roles: [
    "Music Producer",
    "Beatmaker",
    "Composer",
    "Mixing Engineer",
    "Mastering Engineer",
  ],
  genres: [
    "Marathi Hip-Hop",
    "Desi Hip-Hop",
    "Conscious Rap",
    "Boom-Bap",
    "Indian Popping",
    "Breakbeats",
    "Indian Folk-Inspired Hip-Hop Fusion",
  ],
  positioning:
    "KHAKIEE is a sonic architect of the Marathi underground, blending hard-hitting boom-bap foundations, street-heavy percussion, Indian folk influences and unconventional rhythms into a distinctive musical identity.",
  hero: {
    headline: "KHAKIEE",
    subheadline: "THE SOUND BEHIND THE UNDERGROUND.",
    supportingText: "Marathi Hip-Hop. Boom-Bap. Raw Frequencies.",
    image: {
      src: "/images/khakiee-hero.jpg",
      alt: "KHAKIEE performing on a DJ controller and studio mixer in monochrome",
    },
  },
  about: {
    heading: "MORE THAN BEATS. A DISTINCT SONIC IDENTITY.",
    paragraphs: [
      "Rooted in the underground and driven by rhythm, KHAKIEE brings together the raw energy of Marathi hip-hop, boom-bap foundations and the influence of Indian musical traditions.",
      "From hard-hitting street percussion to experimental breakbeats, his production reflects an evolving relationship between culture, rhythm and sound.",
    ],
    philosophy: [
      "Analog texture, gritty drum transients, and unhurried pocket over sterile quantization.",
      "Rhythmic architecture built for both lyricists in the booth and dancers in the cypher.",
      "Marathi street sensibility fused with traditional Indian cadence and sampling craft.",
    ],
    influences: [
      "Classic Boom-Bap & Sample Chopping",
      "Pune & Marathi Street Culture",
      "Traditional Indian Percussion & Folk Cadences",
      "Funk, Breakbeats & Popping Groove Culture",
    ],
    portrait: {
      src: "/images/khakiee-about.png",
      alt: "KHAKIEE artist portrait placeholder — awaiting supplied photography",
      placeholderLabel:
        "ARTIST PORTRAIT PLACEHOLDER — AWAITING SUPPLIED PHOTOGRAPH",
    },
    extendedBioPlaceholder:
      "Extended biography and verified career timeline will appear here once supplied by the artist.",
    milestonesPlaceholder:
      "Verified release milestones and studio chronology pending artist confirmation.",
  },
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@_khaki_ee",
      url: "https://www.instagram.com/khaki_ee/",
      status: "verified",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "KhakieeFunk",
      url: "https://youtube.com/c/KhakieeFunk",
      status: "verified",
    },
    {
      id: "spotify",
      label: "Spotify",
      handle: "KHAKIEE",
      url: null,
      status: "pending_url",
      note: "Official Spotify artist URL pending verification",
    },
    {
      id: "apple-music",
      label: "Apple Music",
      handle: "KHAKIEE",
      url: null,
      status: "pending_url",
      note: "Official Apple Music artist URL pending verification",
    },
    {
      id: "jiosaavn",
      label: "JioSaavn",
      handle: "KHAKIEE",
      url: null,
      status: "pending_url",
      note: "Official JioSaavn artist URL pending verification",
    },
  ],
};
