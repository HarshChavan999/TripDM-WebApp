import { Metadata } from 'next';
import { Suspense } from 'react';
import HomeClient from '../HomeClient';
import PageLoader from '@/components/PageLoader';
import { fetchApprovedListingsSSR } from '@/lib/firestoreQueries';

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Explore Popular Destinations | TripDM",
  description: "Browse curated travel destinations, packages, and custom itineraries crafted by verified travel agents.",
  alternates: {
    canonical: 'https://tripdm.com/destinations',
  },
  openGraph: {
    title: "Explore Popular Destinations | TripDM",
    description: "Browse curated travel destinations, packages, and custom itineraries crafted by verified travel agents.",
    url: 'https://tripdm.com/destinations',
    siteName: 'TripDM',
    type: 'website',
  },
};

export default async function DestinationsPage() {
  const { listings } = await fetchApprovedListingsSSR({
    limit: 48,
    includeAgencies: false,
    agencyLimit: 100,
    revalidateSeconds: 300,
  });

  return (
    <Suspense fallback={<PageLoader text="Loading destinations..." />}>
      <HomeClient initialListings={listings} defaultSection="destinations" routeMode="user" />
    </Suspense>
  );
}
