import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daily Longevity Subscriptions | FarmHour Microgreens",
  description:
    "Subscribe to FarmHour Essential. 6 fresh living microgreens deliveries per month, harvested within 2-4 hours and delivered free in Nellore & Kavali. 40x more nutrients, zero pesticides.",
  alternates: {
    canonical: "https://microgreens.farmhour.in/subscriptions",
  },
  openGraph: {
    title: "Daily Longevity Microgreens Subscription | FarmHour",
    description:
      "Replace synthetic pills with living nutrition. 6 scheduled harvests delivered fresh to your door per month in Nellore & Kavali.",
    url: "https://microgreens.farmhour.in/subscriptions",
    siteName: "FarmHour Microgreens",
    images: [
      {
        url: "https://microgreens.farmhour.in/logo.png",
        width: 1200,
        height: 630,
        alt: "FarmHour Microgreens Subscription",
      },
    ],
  },
};

export default function SubscriptionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
