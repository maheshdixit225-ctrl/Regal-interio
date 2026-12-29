import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/content/navigation";
import { consultation, contactLinks, known, site } from "@/content/site";
import styles from "./Footer.module.css";

export default function Footer() {
  const address = known(site.address);
  const hours = known(site.hours);
  const mapUrl = known(site.mapUrl);

  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" aria-label="Regal Interio, home">
            <Image src="/brand/logo-on-oxblood.png" alt="" width={1520} height={308} sizes="(min-width: 64rem) 420px, 280px" />
          </Link>
          <p>Kitchens and wardrobes for homes in India, designed around the people who live there.</p>
        </div>

        <nav aria-label="Footer" className={styles.column}>
          <h2>Explore</h2>
          {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>

        <div className={styles.column}>
          <h2>Talk to us</h2>
          <Link href={consultation.href}>{consultation.label}</Link>
          {contactLinks.map(({ kind, label, href }) => <a key={kind} href={href}>{label}</a>)}
          {site.social.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
        </div>

        {(address || hours) && (
          <address className={styles.column}>
            <h2>Visit</h2>
            {address && <span>{address}</span>}
            {hours && <span>{hours}</span>}
            {mapUrl && <a href={mapUrl}>See it on a map</a>}
          </address>
        )}
      </div>

      <div className={styles.base}>
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className={styles.legal}>
          <Link href="/privacy">Privacy</Link>
          <Link href="/image-credits">Image credits</Link>
        </p>
      </div>
    </footer>
  );
}
