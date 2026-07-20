/**
 * Analytics utility for tracking user interactions
 * Ready for integration with real analytics providers (GA4, Mixpanel, etc.)
 */

const ANALYTICS_ENABLED = process.env.NODE_ENV === "production";

const track = (event, properties = {}) => {
  if (!ANALYTICS_ENABLED) return;

  if (typeof window.gtag === "function") {
    window.gtag("event", event, properties);
  }

  if (typeof window.analytics?.track === "function") {
    window.analytics.track(event, properties);
  }
};

export const analytics = {
  pageView: (pageName) => {
    track("page_view", { page_name: pageName });
  },

  contentClick: (contentId, contentType, title) => {
    track("content_click", {
      content_id: contentId,
      content_type: contentType,
      title,
    });
  },

  videoStart: (contentId, title) => {
    track("video_start", { content_id: contentId, title });
  },

  search: (query, resultsCount) => {
    track("search", { query, results_count: resultsCount });
  },

  favoriteToggle: (contentId, action) => {
    track("favorite_toggle", { content_id: contentId, action });
  },

  heroInteraction: (title) => {
    track("hero_interaction", { title });
  },

  railScroll: (railTitle, direction) => {
    track("rail_scroll", { rail_title: railTitle, direction });
  },

  filterApplied: (filterType, value) => {
    track("filter_applied", { filter_type: filterType, value });
  },
};

export default analytics;