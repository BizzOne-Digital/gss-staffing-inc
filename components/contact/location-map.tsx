"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { directionsUrl, fullAddress, mapEmbedUrl } from "@/config/site";

/** Click-to-load map: no third-party requests until the visitor asks for it. */
export function LocationMap() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="section" aria-labelledby="map-title">
      <div className="container-site">
        <div data-reveal className="grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft lg:grid-cols-[0.8fr_1.4fr]">
          <div className="flex flex-col justify-center p-8 sm:p-10">
            <p className="eyebrow">Find us</p>
            <h2 id="map-title" className="h-section mt-4">Office Location</h2>
            <p className="mt-5 flex items-start gap-3 leading-relaxed text-muted">
              <MapPin className="mt-1 size-5 shrink-0 text-teal-600" aria-hidden="true" /> {fullAddress}
            </p>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 self-start">
              <Navigation className="size-[18px]" aria-hidden="true" /> Get Directions
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div className="relative min-h-[320px] bg-teal-50 sm:min-h-[400px]">
            {loaded ? (
              <iframe
                title={`Map showing ${fullAddress}`}
                src={mapEmbedUrl}
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center overflow-hidden">
                <svg className="absolute inset-0 size-full text-teal-600/15" aria-hidden="true">
                  <defs>
                    <pattern id="map-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                      <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                  <path d="M0 220 C 200 180, 340 300, 620 230 S 900 160, 1200 210" stroke="currentColor" strokeWidth="18" fill="none" />
                  <path d="M380 0 C 360 160, 420 280, 400 600" stroke="currentColor" strokeWidth="12" fill="none" />
                </svg>
                <div className="relative flex flex-col items-center text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-navy-900 text-teal-400 shadow-lift">
                    <MapPin className="size-8" aria-hidden="true" />
                  </span>
                  <button type="button" onClick={() => setLoaded(true)} className="btn-light mt-5">
                    Load interactive map
                  </button>
                  <p className="mt-2 text-xs text-muted">Loads Google Maps</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
