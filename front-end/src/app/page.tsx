import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProfileImage from "@/components/ui/ProfileImage";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-layout">
        <div style={{ flex: "1 1 300px" }}>
          <h1 className="hero-title">Hello, I&apos;m Matteo</h1>
          <p className="hero-subtitle">
            Final-year Applied Computer Science student at UC Leuven-Limburg (UCLL).
          </p>
          <p
            className="prose-measure"
            style={{
              fontSize: "1.15rem",
              lineHeight: "1.7",
              color: "var(--text-main)",
            }}
          >
            I specialize in IT-Infrastructure with a strong interest in Advanced
            Networking &amp; Security, Wireless Communication, Cloud and
            Infrastructure. I enjoy building secure, scalable networks and web
            apps, configuring servers and exploring the technical depths of
            communication systems.
          </p>
          <div className="hero-actions">
            <Link href="/projects" className="hero-cta hero-cta-primary">
              <span>View Projects</span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="hero-cta-arrow"
              />
            </Link>
            <Link href="/contact" className="hero-cta hero-cta-secondary">
              Contact
            </Link>
          </div>
        </div>

        {/* Protected Profile Image */}
        <div style={{ flexShrink: 0 }}>
          <ProfileImage />
        </div>
      </div>
    </section>
  );
}
