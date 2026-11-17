import { useState } from "react";
import { AsciiHero } from "./AsciiHero";
import "./TileRevealPlayground.css";

export function AsciiHeroPlayground() {
  const [text, setText] = useState("K4mp47");
  const [subtitle, setSubtitle] = useState("A New Animated Component");

  return (
    <div className="tile-playground">
      <div className="tile-playground__bar"><span>AsciiHero.tsx</span></div>
      <div className="flex min-h-[240px] items-center justify-center bg-[#19043b] py-12 sm:min-h-[380px]" role="region" aria-label="Live ASCII hero preview">
        <AsciiHero text={text} subtitle={subtitle} />
      </div>
      <div className="tile-playground__settings">
        <div className="tile-playground__heading">
          <h3>Settings</h3>
          <button type="button" onClick={() => { setText("K4mp47"); setSubtitle("A New Animated Component"); }}>Reset</button>
        </div>
        <p className="tile-playground__note mt-3">Edit the text and subtitle to see your changes live.</p>
        <label className="tile-playground__headline" htmlFor="ascii-hero-text">
          Text
          <input id="ascii-hero-text" type="text" value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <label className="tile-playground__headline" htmlFor="ascii-hero-subtitle">
          Subtitle
          <input id="ascii-hero-subtitle" type="text" value={subtitle} onChange={(event) => setSubtitle(event.target.value)} />
        </label>
      </div>
    </div>
  );
}
