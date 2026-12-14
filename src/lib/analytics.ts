import posthog from 'posthog-js';

// PostHog configuration
export const posthogConfig = {
  apiKey: import.meta.env.VITE_POSTHOG_KEY || '',
  apiHost: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
  options: {
    // Privacy-first configuration
    capture_pageview: false, // We'll handle page views manually
    persistence: 'localStorage' as const, // Less invasive than cookies

    // Autocapture configuration - automatically track clicks on buttons and links
    autocapture: true,

    // Session recording configuration
    disable_session_recording: false,
    enable_recording_console_log: false, // Don't record console logs for privacy
    session_recording: {
      recordCrossOriginIframes: false,
      maskAllInputs: true, // Mask form inputs for privacy
      maskTextSelector: '[data-private]', // Mask elements with this attribute
      sampling: {
        minimumDuration: 2000, // Only record sessions longer than 2 seconds
      },
    },

    // Disable in development
    loaded: (ph: { opt_out_capturing: () => void }) => {
      if (import.meta.env.DEV) {
        ph.opt_out_capturing();
      }
    },
  },
};

// Event names - centralized constants for type safety
export const ANALYTICS_EVENTS = {
  // CTA interactions
  CTA_CLICK_EMAIL: 'cta_click_email',
  CTA_CLICK_BOOKING: 'cta_click_booking',
  // Somebody booked a call on /hej. Length and place only, never who.
  BOOKING_CONFIRMED: 'booking_confirmed',
  CTA_TOGGLE_DETAILS: 'cta_toggle_details',

  // Michael's LinkedIn link at the bottom of the page
  TEAM_CLICK_LINKEDIN: 'team_click_linkedin',

  // Demo modal
  DEMO_MODAL_OPEN: 'demo_modal_open',
  DEMO_MODAL_CLOSE: 'demo_modal_close',
  DEMO_CLICK_EMAIL: 'demo_click_email',

  // Examples section
  EXAMPLES_CAROUSEL_NAV: 'examples_carousel_nav',
  EXAMPLES_CAPABILITY_CLICK: 'examples_capability_click',

  // Impact prototypes
  IMPACT_SECTION_TOGGLE: 'impact_section_toggle',
  IMPACT_SPOTLIGHT_NAV: 'impact_spotlight_nav',

  // Opening film
  FILM_OPEN: 'film_open',
  // Michael's videos that open in place (hero 1:29, problem 1:30)
  VIDEO_PLAY: 'video_play',
  // The podcast, on phones and on /listen: once when it first starts, once when it has played to the end
  PODCAST_PLAY: 'podcast_play',
  // The podcast box at the bottom of a phone screen: it was there, the reader closed it (playing or not), or brought it back from the line under the footer
  PODCAST_BOX_SHOWN: 'podcast_box_shown',
  PODCAST_BOX_CLOSED: 'podcast_box_closed',
  PODCAST_BOX_REOPENED: 'podcast_box_reopened',
  PODCAST_FINISHED: 'podcast_finished',
  // Save was pressed. `how`: shared, cancelled (the share menu was closed again), copied, or shown (the address, when copying was refused)
  PODCAST_SAVE: 'podcast_save',
  PODCAST_DOWNLOAD: 'podcast_download',
  // The link under the footer to the project types at /projects
  PROJECTS_LINK_CLICK: 'projects_link_click',
  FILM_CLOSE: 'film_close',
  FILM_SOUND_ON: 'film_sound_on',

  // Section tracking
  SECTION_VIEW: 'section_view',
  // A visitor unfolds one of the four story sections
  SECTION_EXPLORE: 'section_explore',
  SECTION_TIME: 'section_time',

  // Page views
  PAGE_VIEW: 'page_view',
} as const;

// Event property types for better type safety
export interface AnalyticsEventProperties {
  // Common properties
  [key: string]: string | number | boolean | undefined;

  // Specific event properties
  location?: string; // Component location
  email?: string; // Email address (for tracking which email was clicked)
  direction?: 'next' | 'prev'; // Carousel direction
  capability?: string; // Capability name
  section?: string; // Section name
  expanded?: boolean; // Toggle state
  linkedin_url?: string; // LinkedIn profile URL
  team_member?: string; // Team member name
  seconds?: number; // Time spent in seconds (for section_time events)
}

// Initialize PostHog
export function initPostHog(): void {
  if (!posthogConfig.apiKey) {
    console.warn('PostHog API key not found. Analytics disabled.');
    return;
  }

  posthog.init(posthogConfig.apiKey, {
    api_host: posthogConfig.apiHost,
    ...posthogConfig.options,
  });
}

// Helper to check if PostHog is enabled
export function isAnalyticsEnabled(): boolean {
  return !!posthogConfig.apiKey && !import.meta.env.DEV;
}
