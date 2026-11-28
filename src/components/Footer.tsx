import { icons } from "@/lib/icons";
import { FooterInstall } from "./FooterInstall";
import { LogoMark } from "./Logo";
import { SvgIcon } from "./SvgIcon";

// Product Hunt badge. It is an image loaded from Product Hunt, so the privacy policy mentions it.
const PH_LINK =
  "https://www.producthunt.com/products/handicon?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-handicon";
const PH_IMAGE = "https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1332124";
const PH_ALT = "Handicon - Soft, rounded icons for React — install with one command | Product Hunt";

// A few icons shown as a quiet row of proof above the sign-off.
const SAMPLE = ["heart", "bell", "wand", "cloud-upload", "calendar", "shield-check", "pencil", "zap", "map-pin", "layers"];
const sample = SAMPLE.map((n) => icons.find((i) => i.name === n)).filter((i): i is (typeof icons)[number] => Boolean(i));

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta">
          <div className="footer__cta-copy">
            <h2>Add Handicon to your project.</h2>
            <p>One command, then import the icons you need.</p>
          </div>
          <FooterInstall />
          <ul className="footer__strip" aria-hidden="true">
            {sample.map((icon) => (
              <li key={icon.name}>
                <SvgIcon icon={icon} size={26} />
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__main">
          <div className="footer__about">
            <span className="footer__brand">
              <LogoMark size={24} />
              Handicon
            </span>
            <p>Soft, rounded icons for React. {icons.length} icons on a 24px grid.</p>
          </div>

          <div className="footer__side">
            <nav className="footer__links" aria-label="Footer">
              <a href="/#icons">Icons</a>
              <a href="/#usage">Usage</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/license">License</a>
            </nav>

            <a className="footer__ph" href={PH_LINK} target="_blank" rel="noopener noreferrer">
              {/* Two images, one per theme. Only the one that is showing is downloaded. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="footer__ph-img footer__ph-img--light"
                alt={PH_ALT}
                width={250}
                height={54}
                src={`${PH_IMAGE}&theme=neutral&t=1795839867026`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="footer__ph-img footer__ph-img--dark"
                alt={PH_ALT}
                width={250}
                height={54}
                src={`${PH_IMAGE}&theme=dark&t=1795839970641`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>Free to use in any project. Selling or republishing the icons is not allowed.</p>
          <p className="footer__credit">
            <span>A product of</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="footer__mecozx" src="/mecozx.png" alt="mecozx" width={531} height={80} />
          </p>
        </div>
      </div>
    </footer>
  );
}
