/**
 * Photography. Every photo is from Unsplash (free to use under the Unsplash
 * licence); credits are kept here and shown wherever a photo is large.
 * Files live in /public/photos, resized to 1600px wide.
 */

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the subject sits, for object-position when cropped. */
  focus?: string;
  credit: { name: string; handle: string };
}

const p = (
  file: string,
  alt: string,
  width: number,
  height: number,
  name: string,
  handle: string,
  focus?: string,
): Photo => ({ src: `/photos/${file}.jpg`, alt, width, height, focus, credit: { name, handle } });

/** One photo per service, keyed by service slug. */
export const SERVICE_PHOTOS: Record<string, Photo> = {
  "ai-automation": p("ai-automation", "Two colleagues mapping a workflow with sticky notes on a glass wall", 1600, 1066, "airfocus", "airfocus", "60% 40%"),
  "ai-chat-support": p("ai-chat-support", "A smiling support agent wearing a headset at her desk", 1600, 1067, "BaljkanN4", "baljkann4", "75% 40%"),
  "ai-codebase-integration": p("ai-codebase-integration", "Two developers reviewing code together on a laptop", 1600, 1066, "@disruptxn", "disruptxn", "60% 40%"),
  "web-design-development": p("web-design-development", "A designer sketching a site map on a whiteboard", 1600, 1068, "WOCinTech Chat", "wocintechchat", "55% 40%"),
  "mobile-app-development": p("mobile-app-development", "A hand holding a phone with an app dashboard in front of a laptop", 1600, 1200, "Balázs Kétyi", "balazsketyi", "50% 50%"),
  "logo-design": p("logo-design", "A designer hand lettering a mark on tracing paper", 1600, 1057, "Kelly Sikkema", "kellysikkema", "50% 40%"),
  branding: p("branding", "A brand team choosing colours and type around a table of printed swatches", 1600, 900, "Vitaly Gariev", "silverkblack", "50% 45%"),
  "motion-graphics": p("motion-graphics", "An editor working on a video timeline in a dark studio", 1600, 809, "Mark Cruz", "mark_crz", "35% 50%"),
  "content-writing": p("content-writing", "A writer drafting in a notebook beside a laptop and coffee", 1600, 1066, "Thought Catalog", "thoughtcatalog", "50% 50%"),
  seo: p("seo", "Four coworkers smiling over search results on a laptop", 1600, 1066, "Jud Mackrill", "judmackrill", "45% 45%"),
  "aeo-integration": p("aeo-integration", "A woman smiling at an answer on her laptop", 1600, 1066, "Brooke Cagle", "brookecagle", "60% 45%"),
  "social-media-marketing": p("social-media-marketing", "A creator checking a shot on her phone beside a camera on a tripod", 1600, 1200, "Tri Vo", "mtmanhtri", "60% 45%"),
};

export const TEAM_PHOTOS = {
  laughing: p("team-laughing", "Three teammates laughing together over laptops at a wooden table", 1600, 1066, "Brooke Cagle", "brookecagle", "50% 45%"),
  review: p("team-review", "Designers and engineers reviewing work together at one screen", 1600, 900, "Vitaly Gariev", "silverkblack", "45% 40%"),
};

export const servicePhoto = (slug: string) => SERVICE_PHOTOS[slug];

export const creditUrl = (handle: string) =>
  `https://unsplash.com/@${handle}?utm_source=nerdstech&utm_medium=referral`;
