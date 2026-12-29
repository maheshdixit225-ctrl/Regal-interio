import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/content/navigation";
import { consultation, contactLinks } from "@/content/site";
import HeaderState from "./HeaderState";
import MobileMenu from "./MobileMenu";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <>
      <HeaderState />
      {contactLinks.length > 0 && (
        <address className={styles.bar} data-contact-bar>
          {contactLinks.filter(({ kind }) => kind !== "whatsapp").map(({ kind, short, href }) => <a key={kind} href={href}>{short}</a>)}
        </address>
      )}
      <header className={styles.header}>
        <div className={styles.row}>
          <Link href="/" className={styles.logo} aria-label="Regal Interio, home">
            <Image src="/brand/logo-on-cream.png" alt="" width={1520} height={308} sizes="260px" quality={88} loading="eager" />
          </Link>

          <nav aria-label="Main" className={styles.nav}>
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href} className={styles.link}>
                {label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link href={consultation.href} className={styles.consult} aria-label={consultation.label}>
              Book<span className={styles.rest}>&nbsp;a consultation</span>
            </Link>
            <MobileMenu links={navigation} consultation={consultation} contacts={contactLinks.filter(({ kind }) => kind !== "whatsapp")} />
          </div>
        </div>
      </header>
    </>
  );
}
