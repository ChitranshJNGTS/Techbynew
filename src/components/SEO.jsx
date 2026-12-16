
import React from "react";
import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  path = "/",
  noIndex = false,
}) {
  const canonical = `https://techby.in${path}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <link rel="canonical" href={canonical} />

      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="TechBy" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta
        property="og:image"
        content="https://techby.in/techby-logo.png"
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta
        name="twitter:image"
        content="https://techby.in/techby-logo.png"
      />
    </Helmet>
  );
}
