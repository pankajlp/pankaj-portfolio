// The product walkthrough: one RFQ from the customer's file to the award, narrated and captioned.
// preload="none" so the 11 MB file loads only when a visitor presses play.
export default function DemoVideo({ className = "section border-b border-rule" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="demo-video">
      <div className="wrap">
        <h2 id="demo-video" className="mb-3">See a tender go through it</h2>
        <p className="lead mb-8 max-w-[60ch] text-ink-2">
          One customer RFQ, from the file as it arrived to the award: intake, pricing teams, rates, the
          customer&apos;s own file and plain-language questions, in under two minutes.
        </p>
        <figure className="m-0">
          <video
            className="block w-full rounded-[var(--radius-card)] border border-rule bg-paper"
            controls
            playsInline
            preload="none"
            poster="/video/rfq-intelligence-demo-poster.jpg"
            width={1920}
            height={1080}
          >
            <source src="/video/rfq-intelligence-demo.mp4" type="video/mp4" />
            Your browser cannot play this video. <a href="/video/rfq-intelligence-demo.mp4" className="link">Download it (MP4)</a>.
          </video>
          <figcaption className="meta mt-3">
            Narrated, with captions. Recorded on the demo workspace: every customer, lane and rate in it is fictitious sample data.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
