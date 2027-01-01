import { site, whatsappHref } from "@/lib/site";

export function ScanStage({ fullGradient = false }: { fullGradient?: boolean }) {
  return (
    <>
      <div className="hero-stage" id="hero-stage">
        <p className="giant" aria-hidden="true">
          SCAN
        </p>
        <canvas id="bench" width={1280} height={720} aria-hidden="true" />
        <div className="static-bench" id="static-bench">
          <svg viewBox="0 0 640 420" role="img" aria-label="Laptop illustration for YRB Service Centre">
            <defs>
              {fullGradient ? (
                <linearGradient id="g-lid" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#2a333c" />
                  <stop offset="1" stopColor="#12181e" />
                </linearGradient>
              ) : null}
              <linearGradient id="g-scan" x1="0" x2="1">
                <stop offset="0" stopColor="#ffb020" stopOpacity="0" />
                <stop offset="0.5" stopColor="#ffb020" />
                <stop offset="1" stopColor="#ffb020" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="40" y="318" width="560" height="28" rx="6" fill="#1a2228" />
            <rect x="168" y="58" width="304" height="196" rx="10" fill="#8b97a3" stroke="#c5d0d8" strokeWidth="3" />
            <rect x="184" y="74" width="272" height="164" rx="4" fill="#0b1c18" />
            <text x="200" y="118" fill="#c6f25a" fontSize="28" fontFamily="sans-serif" fontWeight="700">
              YRB
            </text>
            <text x="200" y="142" fill="#d5dee4" fontSize="14" fontFamily="sans-serif">
              Service Centre
            </text>
            <rect x="156" y="254" width="328" height="64" rx="8" fill="#9aa6b0" stroke="#d5dee4" strokeWidth="2" />
            <rect x="176" y="266" width="288" height="28" rx="3" fill="#1c242c" />
            <rect x="268" y="298" width="104" height="12" rx="3" fill="#151c22" />
            <rect x="318" y="46" width="10" height="280" fill="url(#g-scan)" />
          </svg>
        </div>
      </div>

      <div className="lock-card" id="lock-card" hidden>
        <p className="lock-kicker" id="lock-kicker">
          Service
        </p>
        <h2 id="lock-title">Display repair</h2>
        <p id="lock-copy">
          Laptop screens that are cracked, dim, or no longer showing a clear picture. Say whether the glass is damaged or
          the picture is missing.
        </p>
        <div className="hero-actions">
          <a className="btn btn-amber" href={site.phoneHref}>
            Call {site.phoneDisplay}
          </a>
          <a className="btn btn-whatsapp" id="lock-whatsapp" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a className="btn btn-ghost" id="lock-enquiry" href="/contact">
            Send an enquiry
          </a>
          <a className="btn btn-ghost" id="lock-page" href="/services">
            Open this service
          </a>
        </div>
        <button className="lock-close" type="button" id="lock-close">
          Close
        </button>
      </div>
    </>
  );
}
