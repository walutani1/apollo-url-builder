"use client";

import dynamic from "next/dynamic";

const ApolloUrlBuilder = dynamic(
  () =>
    import("@/components/apollo-url-builder").then(
      (mod) => mod.ApolloUrlBuilder
    ),
  { ssr: false }
);

export default function Home() {
  return <ApolloUrlBuilder />;
}
