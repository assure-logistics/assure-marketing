import { useState } from "react";
import { Play, X } from "lucide-react";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop",
    alt: "Semi-truck hauling freight on the open highway",
    label: "Long-Haul Freight",
  },
  {
    src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80&auto=format&fit=crop",
    alt: "Fleet of freight trucks ready for dispatch",
    label: "Our Fleet",
  },
  {
    src: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80&auto=format&fit=crop",
    alt: "Modern warehouse with organized freight pallets",
    label: "Warehousing",
  },
  {
    src: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80&auto=format&fit=crop",
    alt: "Loading dock with trucks being loaded",
    label: "Loading & Dispatch",
  },
  {
    src: "https://images.unsplash.com/photo-1471014304325-7bd0a56a38a7?w=800&q=80&auto=format&fit=crop",
    alt: "Cargo containers at a logistics hub",
    label: "Cargo Handling",
  },
  {
    src: "https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=800&q=80&auto=format&fit=crop",
    alt: "Driver in cab ready for a long-haul route",
    label: "Professional Drivers",
  },
];

const videos = [
  {
    poster: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop",
    src: "https://assets.mixkit.co/videos/preview/mixkit-truck-driving-on-a-highway-34798-large.mp4",
    label: "Truck in Motion",
    desc: "Our carriers keep your freight moving 24/7 across all 48 contiguous states.",
  },
  {
    poster: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=900&q=80&auto=format&fit=crop",
    src: "https://assets.mixkit.co/videos/preview/mixkit-worker-moving-packages-in-warehouse-5437-large.mp4",
    label: "Warehouse Operations",
    desc: "State-of-the-art facilities for short and long-term freight storage and distribution.",
  },
];

export default function Gallery() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-[#0f1b2d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
            Our Fleet & Facilities
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Built for the Road Ahead
          </h2>
          <p className="mt-3 text-slate-400">
            From heavy-haul semis to modern warehousing, see the equipment and
            infrastructure behind every reliable delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
          {photos.map((photo) => (
            <div
              key={photo.label}
              className="group relative overflow-hidden rounded-xl border border-white/10"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1b2d]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-3 left-3 text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {photo.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {videos.map((video) => (
            <div
              key={video.label}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5"
            >
              {activeVideo === video.src ? (
                <div className="relative">
                  <video
                    src={video.src}
                    poster={video.poster}
                    autoPlay
                    controls
                    playsInline
                    className="h-64 w-full object-cover"
                  />
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div
                  className="group relative cursor-pointer"
                  onClick={() => setActiveVideo(video.src)}
                >
                  <img
                    src={video.poster}
                    alt={video.label}
                    className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="h-7 w-7 text-[#0f1b2d] translate-x-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0f1b2d] to-transparent px-5 pb-4 pt-12">
                    <p className="text-sm font-semibold text-white">{video.label}</p>
                  </div>
                </div>
              )}
              <div className="p-4">
                <p className="text-sm font-semibold text-white">{video.label}</p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">{video.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
