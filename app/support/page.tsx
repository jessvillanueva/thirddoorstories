import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import EmailCaptureBar from "@/components/ui/EmailCaptureBar";
import Footer from "@/components/layout/Footer";

export default function SupportPage() {
  return (
    <Container>
      <section className="pb-8 pt-12">
        <p className="overline mb-3">Support Third Door Stories</p>
        <h1 className="mb-4 text-heading-1-mobile md:text-heading-1">
          Help map the hidden paths.
        </h1>
        <p className="max-w-prose text-text-secondary">
          Third Door Stories is independent. No ads, no sponsors, no VC. Your
          support keeps the studio running and the map growing.
        </p>
      </section>

      <section className="mb-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Free tier */}
          <div className="rounded-card border border-border-subtle bg-surface p-6">
            <h3 className="mb-2 text-heading-3">Free</h3>
            <p className="mb-4 text-[28px] font-bold text-gold">
              $0 <span className="text-[14px] font-normal text-text-tertiary">forever</span>
            </p>
            <ul className="mb-4 space-y-0">
              {["Public episodes", "Third Door Map access", "Email updates"].map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 border-b border-white/5 py-2 text-body-sm text-text-secondary"
                  >
                    <span className="font-semibold text-support">✓</span>
                    {item}
                  </li>
                )
              )}
            </ul>
            <Button variant="secondary" size="full">
              Join the list
            </Button>
          </div>

          {/* Paid tier */}
          <div className="rounded-card border border-gold bg-surface p-6 shadow-gold-glow">
            <h3 className="mb-2 text-heading-3">Underdog Supporter</h3>
            <p className="mb-4 text-[28px] font-bold text-gold">
              $5{" "}
              <span className="text-[14px] font-normal text-text-tertiary">
                / month
              </span>
            </p>
            <ul className="mb-4 space-y-0">
              {[
                "Everything in Free",
                "Extended interviews",
                "Director\u2019s commentary",
                "Early access to new episodes",
                "Behind-the-scenes content",
                "Name in credits",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 border-b border-white/5 py-2 text-body-sm text-text-secondary"
                >
                  <span className="font-semibold text-support">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="primary" size="full">
              Become a Supporter
            </Button>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <EmailCaptureBar heading="Not ready to support yet? Get free updates when new episodes drop." />
      </section>

      <Footer />
    </Container>
  );
}
