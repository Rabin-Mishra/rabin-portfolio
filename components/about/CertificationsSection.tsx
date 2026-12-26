import { client } from "@/sanity/lib/client";
import { getCertifications } from "@/sanity/lib/queries";
import { ABOUT_DEFAULTS } from "@/lib/constants";
import { CertificationsSectionClient } from "./CertificationsSectionClient";
import { SanityCertification, SanitySiteConfig } from "@/lib/types";

export async function CertificationsSection({ config }: { config?: SanitySiteConfig | null }) {
  const certs = await client.fetch<SanityCertification[]>(getCertifications);
  return (
    <CertificationsSectionClient
      certs={certs}
      heading={config?.certificationsHeading || ABOUT_DEFAULTS.certificationsHeading}
      intro={config?.certificationsIntro || ABOUT_DEFAULTS.certificationsIntro}
      credlyUrl={config?.credlyUrl || ABOUT_DEFAULTS.credlyUrl}
    />
  );
}
