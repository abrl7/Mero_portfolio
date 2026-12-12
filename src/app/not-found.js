import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import MountainRange from "@/components/MountainRange";

export default function NotFound() {
  return (
    <section className="pt-24">
      <div className="container-x">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95]">
          Lost in the <em className="serif-italic">hills.</em>
        </h1>
        <p className="mt-5 max-w-md text-muted">This page doesn’t exist, or it moved. Let’s get you back on the trail.</p>
        <Link href="/" className="btn btn-primary mt-8">
          <ArrowLeft size={16} /> Back home
        </Link>
      </div>
      <MountainRange className="mt-16 h-[160px]" />
    </section>
  );
}
