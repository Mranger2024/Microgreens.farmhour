import posthog from "posthog-js";

/**
 * Helper utility to safely track custom analytics events via PostHog on client-side.
 */
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== "undefined") {
    try {
      posthog.capture(eventName, properties);
    } catch (e) {
      console.warn("PostHog capture failed:", e);
    }
  }
};

export const identifyUser = (distinctId: string, userProperties?: Record<string, any>) => {
  if (typeof window !== "undefined") {
    try {
      posthog.identify(distinctId, userProperties);
    } catch (e) {
      console.warn("PostHog identify failed:", e);
    }
  }
};

export const resetUser = () => {
  if (typeof window !== "undefined") {
    try {
      posthog.reset();
    } catch (e) {
      console.warn("PostHog reset failed:", e);
    }
  }
};

