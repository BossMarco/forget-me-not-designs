import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SITE_URL, BUSINESS } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const title = `Privacy Policy | ${BUSINESS.name}`;
    const desc = `How the ${BUSINESS.name} website handles information you submit or that is collected automatically.`;
    const url = `${SITE_URL}/privacy`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
        <h1 className="font-serif text-4xl text-foreground">Privacy Policy</h1>
        <p className="mt-6 text-muted-foreground">
          This website is operated by {BUSINESS.name}, a florist owned by {BUSINESS.owner}, with a
          studio in {BUSINESS.studioCity}, Texas, serving the {BUSINESS.region}.
        </p>
        <p className="mt-4 text-muted-foreground">
          If you contact us through a form, by phone, or by email, we use the information you send —
          such as your name, phone number, delivery details, occasion, and message — to respond to
          your inquiry and to fulfill flower or gift orders when that is why you wrote to us.
        </p>
        <p className="mt-4 text-muted-foreground">
          Like most websites, the hosting provider may collect standard server logs such as IP
          address, browser type, and pages requested, in order to operate and secure the site. We may
          also use privacy-friendly analytics to understand which pages are visited.
        </p>
        <p className="mt-4 text-muted-foreground">We do not sell your personal information.</p>
        <p className="mt-4 text-muted-foreground">
          To ask a question about this policy, or to request an update or deletion of information you
          have sent us, call{" "}
          <a href={BUSINESS.phonePrimaryTel} className="underline">
            {BUSINESS.phonePrimaryDisplay}
          </a>{" "}
          or {BUSINESS.phoneSecondaryDisplay}.
        </p>
        <p className="mt-4 text-muted-foreground">Last updated: November 30, 2026.</p>
        <p className="mt-8">
          <Link to="/" className="underline">
            Home
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}
