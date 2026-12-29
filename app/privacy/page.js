import { known, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Privacy", description: "What Regal Interio does with the details you send through this website.", path: "/privacy" });

export default function PrivacyPage() {
  const email = known(site.email);
  return (
    <article className="wrap py-16 lg:py-28 [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:text-oxblood [&_p]:mb-4">
      <h1 className="display text-hero mb-10 text-oxblood">Privacy</h1>
      <div className="measure">
        <p className="text-lead">This page says what happens to the details you send us through this website.</p>
        <h2 className="display text-sub">What the form collects</h2>
        <p>The consultation form asks for your name, phone number, city and the room you have in mind. You may add your email address, the kind of home, its stage and any notes.</p>
        <h2 className="display text-sub">How we use it</h2>
        <p>The form sends your details to us by email. We use them to call you and arrange a consultation. This website does not keep a copy in a database.</p>
        <p>To stop misuse, the server holds your internet address in memory for a short time and counts how many requests it sends.</p>
        <h2 className="display text-sub">Cookies and tracking</h2>
        <p>This website sets no advertising or analytics cookies.</p>
        {email && (
          <>
            <h2 className="display text-sub">Your choices</h2>
            <p>To see, correct or delete the details you have sent, write to <a href={`mailto:${email}`} className="text-link">{email}</a>.</p>
          </>
        )}
      </div>
    </article>
  );
}
