import Link from "next/link";
import { Fragment } from "react";
import type { GuideSourceId } from "@/lib/guides";

const TOKEN = /(\[\[[a-z-]+\]\]|\[[^\]]+\]\(\/[^)]+\))/g;

/** Turns [[source]] markers into numbered links to the source list, and [label](/path) into page links. */
export default function GuideText({ text, sources }: { text: string; sources: GuideSourceId[] }) {
  return text.split(TOKEN).map((part, index) => {
    if (part.startsWith("[[")) {
      const id = part.slice(2, -2) as GuideSourceId;
      const number = sources.indexOf(id) + 1;
      return (
        <sup key={index} className="text-[0.7em] leading-none">
          <a
            href={`#source-${id}`}
            aria-label={`Source ${number}`}
            className="px-0.5 font-bold text-[#a3e635] hover:underline"
          >
            {number}
          </a>
        </sup>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    if (link) {
      return (
        <Link key={index} href={link[2]} className="font-bold text-white underline hover:text-[#a3e635]">
          {link[1]}
        </Link>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
