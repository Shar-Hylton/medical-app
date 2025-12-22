'use client'
import React, { useState, useEffect } from "react";
import TextTransition, { presets } from "react-text-transition";

export default function TransitionalText({TEXTS, className}:{TEXTS:string[], className?:string}) {
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    const intervalId = setInterval(
      () => setIndex((i) => i + 1),
      2000 // change every 2 seconds
    );
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={className} style={{ fontWeight: "bold" }}>
      <TextTransition springConfig={presets.wobbly} inline>
        {TEXTS[index % TEXTS.length]}
      </TextTransition>
    </div>
  );
}
