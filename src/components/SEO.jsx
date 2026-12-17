
import React from "react";
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://techby.in";
const DEFAULT_IMAGE = `${SITE_URL}/techby-logo.png`;

export default function SEO({
  title = "TechBy | Jobs, Recruitment & Career Opportunities",
  description = "Discover IT jobs, remote opportunities, recruitment updates and career resources on TechBy.",
  path = "/",
  noIndex = false,
  image = DEFAULT_IMAGE,
  type = "website",
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = `${SITE_URL}${normalizedPath}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <link rel="canonical" href={canonical} />

      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large"
        }
      />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="TechBy" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content="TechBy - Jobs and Recruitment Platform" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

    </Helmet>
  );
}
