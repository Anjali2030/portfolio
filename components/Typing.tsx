"use client";
import { useEffect, useState } from "react";

export default function Typing({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, c = 0, del = false, t: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = words[w];
      setText(word.slice(0, c));
      if (!del && c < word.length) { c++; t = setTimeout(step, 90); }
      else if (!del) { del = true; t = setTimeout(step, 1400); }
      else if (c > 0) { c--; t = setTimeout(step, 45); }
      else { del = false; w = (w + 1) % words.length; t = setTimeout(step, 300); }
    };
    step();
    return () => clearTimeout(t);
  }, [words]);
  return <span className="typed">{text}</span>;
}
