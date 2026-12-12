import type { Metadata } from "next";
import { Suspense } from "react";
import Home from "@/components/Home";
import { CARDS } from "@/lib/movies";

export const metadata: Metadata = { title: "Anime - Kho Phim" };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Home movies={CARDS} scope="anime" />
    </Suspense>
  );
}
