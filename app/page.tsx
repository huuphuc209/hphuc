import { Suspense } from "react";
import Home from "@/components/Home";
import { CARDS } from "@/lib/movies";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Home movies={CARDS} />
    </Suspense>
  );
}
