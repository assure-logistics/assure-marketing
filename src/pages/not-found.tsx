import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowLeft, Truck } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 border border-amber-200 mb-6">
          <Truck className="h-10 w-10 text-amber-600" />
        </div>
        <h1 className="text-6xl font-extrabold tracking-tight text-foreground">404</h1>
        <p className="mt-3 text-xl font-semibold text-foreground">Page Not Found</p>
        <p className="mt-2 text-muted-foreground max-w-sm">
          Looks like this route went off the map. Let's get you back on track.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0f1b2d] hover:bg-amber-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
