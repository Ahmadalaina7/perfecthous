import localFont from "next/font/local";

/**
 * Zelf gehoste lettertypen (geen externe font-CDN): sneller en AVG-vriendelijk.
 * Playfair is één variabel bestand (400–600). DM Sans heeft daarnaast een losse
 * 700: de variabele versie stopt bij 600, waardoor `font-bold` op het logo-
 * woordmerk anders geen echt vet opleverde.
 *
 * Staat hier en niet in het root-layout omdat er twee root-layouts zijn: de
 * publieke site (met per taal `lang` en `dir`) en het beheerpaneel.
 */
const playfair = localFont({
  src: [
    { path: "./playfair-display-400_600-latin.woff2", weight: "400 600", style: "normal" },
    { path: "./playfair-display-400_600-latin-ext.woff2", weight: "400 600", style: "normal" },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  preload: true,
});

const dmSans = localFont({
  src: [
    { path: "./dm-sans-400_600-latin.woff2", weight: "400 600", style: "normal" },
    { path: "./dm-sans-400_600-latin-ext.woff2", weight: "400 600", style: "normal" },
    { path: "./dm-sans-700-latin.woff2", weight: "700", style: "normal" },
    { path: "./dm-sans-700-latin-ext.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  preload: true,
});

/** Beide fontvariabelen; op `<html>` zetten. */
export const fontClassName = `${playfair.variable} ${dmSans.variable}`;
