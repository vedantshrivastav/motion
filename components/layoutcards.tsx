// This is half done revisit the video to complete this
"use client";
import { div } from "motion/react-client";
import Link from "next/link";
import React, { useState } from "react";

export const LayoutCards = () => {
  const [current, setcurrent] = useState<Card | null>(null);
  return (
    <div className="py-20 bg-gray-100 min-h-screen relative">
      {current && (
        <div className="h-[600px] fixed inset-0 z-20 m-auto w-72 rounded-2xl border border-neutral-200 p-4 bg-white">
          <img
            src={current.src}
            alt={current.title}
            className="w-full aspect-square rounded-2xl"
          />
          <div className="flex flex-col justify-between items-center items-start">
            <div className="flex items-start justify-between w-full gap-2 py-4">
              <div className="flex flex-col items-start gap-2">
                <h2 className="font-bold text-xs tracking-tight text-black">
                  {current.title}
                </h2>
                <p className="text-[10px] text-neutral-500">
                  {current.description}
                </p>
              </div>
            </div>
            <Link
              href={current.ctaLink}
              className="px-2 py-1 bg-green-500 text-white text-xs rounded-full"
            >
              {current.ctaText}
            </Link>
          </div>
          <div className="h-40 overflow-auto">{current.content}</div>
        </div>
      )}
      <div className="max-w-lg mx-auto flex flex-col gap-10">
        {cards.map((card, idx) => (
          <button
            onClick={() => setcurrent(card)}
            key={card.title}
            className="p-4 rounded-lg cursor-pointer flex justify-between items-center bg-white border-neutral-200"
          >
            <div className="flex gap-4 items-center">
              <img
                src={card.src}
                alt="image"
                className="h-20 aspect-square rounded-lg"
              />
              <div className="flex flex-col items-start gap-2">
                <h2 className="font-bold text-xs tracking-tight text-black">
                  {card.title}
                </h2>
                <p className="text-[10px] text-neutral-500">
                  {card.description}
                </p>
              </div>
            </div>
            <div className="px-2 py-1 bg-green-500 text-white text-xs rounded-full shadow-sm">
              {card.ctaText}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
type Card = {
  description: string;
  title: string;
  src: string;
  ctaText: string;
  ctaLink: string;
  content: React.ReactNode;
};

const cards: Card[] = [
  {
    description: "The Weeknd",
    title: "Blinding Lights",
    src: "https://assets.aceternity.com/demos/lana-del-rey.jpeg",
    ctaText: "Play",
    ctaLink: "https://ui.aceternity.com/templates",
    content: (
      <p className="text-[10px] text-neutral-500">
        The Weeknd, a Canadian singer-songwriter, is known for his dark, moody,
        and futuristic sound. Rising from the underground music scene, he
        quickly became a global phenomenon with his distinctive vocals and
        genre-blending style. <br /> <br /> His music often explores themes of
        heartbreak, excess, and self-reflection, inspired by R&B, pop, and
        synthwave. Blinding Lights, one of his most iconic tracks, achieved
        worldwide acclaim and broke numerous chart records. <br /> <br /> With
        his bold aesthetic, cinematic storytelling, and innovative sound, The
        Weeknd continues to push boundaries and redefine modern pop culture.
      </p>
    ),
  },
  {
    description: "Taylor Swift",
    title: "Cardigan",
    src: "https://assets.aceternity.com/demos/lana-del-rey.jpeg",
    ctaText: "Play",
    ctaLink: "https://ui.aceternity.com/templates",
    content: (
      <p className="text-[10px] text-neutral-500">
        Taylor Swift, one of the most influential singer-songwriters of her
        generation, is celebrated for her narrative-driven songwriting and
        emotional depth. From her country roots to indie folk and pop stardom,
        Swift has continually reinvented herself while maintaining a powerful
        connection with her audience. <br /> <br /> Cardigan showcases her
        storytelling at its finest, exploring nostalgia, vulnerability, and lost
        love through poetic lyricism. <br /> <br /> With multiple award-winning
        albums and a global fan base, Taylor Swifts artistry has made a lasting
        impact on the music industry and beyond.
      </p>
    ),
  },
  {
    description: "Billie Eilish",
    title: "Ocean Eyes",
    src: "https://assets.aceternity.com/demos/lana-del-rey.jpeg",
    ctaText: "Play",
    ctaLink: "https://ui.aceternity.com/templates",
    content: (
      <p className="text-[10px] text-neutral-500">
        Billie Eilish, an American singer-songwriter, rose to fame with her
        unique sound blending whispery vocals, minimalist production, and raw
        emotional themes. Her breakout hit, Ocean Eyes, captivated millions with
        its dreamy atmosphere and haunting beauty. <br /> <br /> Known for her
        bold creative expression and genre-defying music, Billie has become a
        symbol of authenticity for a new generation. <br /> <br /> Her
        innovative approach to music and visuals continues to influence
        contemporary pop, establishing her as one of the most compelling artists
        of the decade.
      </p>
    ),
  },
];
