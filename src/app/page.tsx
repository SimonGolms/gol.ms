import { PageShell } from '../components/PageShell/PageShell';
import { SocialLink } from '../components/SocialLink/SocialLink';
import { Typewriter } from '../components/Typewriter/Typewriter';
import { config } from '../config';
import { serializeJsonLd } from '../site/site';

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd() }} />
      <PageShell
        footer={config.socialLinks.map((link) => (
          <SocialLink key={link.url} {...link} />
        ))}
        title={config.heading}
      >
        <Typewriter texts={config.typewriterTexts} />
      </PageShell>
    </>
  );
}
