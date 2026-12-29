// Title, description, canonical link and sharing image for one page
export function pageMetadata({ title, description, path, image = "home" }) {
  const og = { url: `/og/${image}.jpg`, width: 1200, height: 630, alt: "Regal Interio" };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: title ?? "Regal Interio", description, url: path, siteName: "Regal Interio", locale: "en_IN", type: "website", images: [og] },
    twitter: { card: "summary_large_image", images: [og.url] },
  };
}
