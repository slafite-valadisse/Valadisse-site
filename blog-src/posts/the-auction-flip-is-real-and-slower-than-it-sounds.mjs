// Post metadata and body. Body is a small markdown subset: ### headings,
// paragraphs, numbered lists, **bold**, *italic*, [text](url).
// Run `node scripts/build-blog.mjs` after editing.
export default {
  title: 'The auction flip is real, and slower than it sounds. Get ready before the 2027 pilots',
  slug: 'the-auction-flip-is-real-and-slower-than-it-sounds',
  date: '2026-12-03',
  author: 'Stephan Lafite',
  category: 'Market shifts',
  readTime: '5 min',
  excerpt:
    'Two months after Prebid proposed letting ad servers bid into its auction, the first code work is queued and the court order is still unsigned. Why independent publishers should prepare now, before pilots open in 2027.',
  sources: [
    {
      author: 'Prebid.org',
      date: '2026, November 19',
      title: 'Ad server adapters: define ext.prebid.as (request and response) and bid.ext.prebid.deal; deprecate ext.prebid.dealpriority',
      descriptor: '[GitHub issue 5110]',
      publication: 'GitHub',
      url: 'https://github.com/prebid/prebid-server/issues/5110',
      linkTitle: true,
    },
    {
      author: 'Rijo, L.',
      date: '2026a, September 17',
      title: 'Unsealed ruling orders Google to open AdX and DFP to Prebid',
      publication: 'PPC Land',
      url: 'https://ppc.land/unsealed-ruling-orders-google-to-open-adx-and-dfp-to-prebid/',
      linkTitle: true,
    },
    {
      author: 'Rijo, L.',
      date: '2026b, October 6',
      title: 'DOJ wants AdX open to Prebid in six months, Google asks for twelve',
      publication: 'PPC Land',
      url: 'https://ppc.land/doj-wants-adx-open-to-prebid-in-six-months-google-asks-for-twelve/',
      linkTitle: true,
    },
    {
      author: 'Rijo, L.',
      date: '2026c, November 28',
      title: 'Making Google just another bidder could take Prebid into 2028, Weide says',
      publication: 'PPC Land',
      url: 'https://ppc.land/making-google-just-another-bidder-could-take-prebid-into-2028-weide-says/',
      linkTitle: true,
    },
    {
      author: 'Schiff, A.',
      date: '2026, September 16',
      title: "The court just unsealed Judge Brinkema's remedies decision in the Google ad tech antitrust case. Here's your TL;DR",
      publication: 'AdExchanger',
      url: 'https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/',
      linkTitle: true,
    },
    {
      author: 'Shields, R.',
      date: '2026, October 20',
      title: 'Ad Tech Briefing: Can flipping the ad auction wrest control of ad tech from Google?',
      publication: 'Digiday',
      url: 'https://digiday.com/marketing/ad-tech-briefing-can-flipping-the-ad-auction-wrest-control-of-ad-tech-from-google/',
      linkTitle: true,
    },
    {
      author: 'Sluis, S.',
      date: '2026, October 15',
      title: "The auction flip: Prebid's plan to swap places with Google",
      descriptor: '[Podcast]',
      publication: 'AdExchanger',
      url: 'https://www.adexchanger.com/the-big-story/the-auction-flip-prebids-plan-to-swap-places-with-google/',
      linkTitle: true,
    },
    {
      author: 'Weide, K.',
      date: '2026, November 9',
      title: 'Google owns the auction. Prebid wants to take away the gavel.',
      publication: 'Marketecture',
      url: 'https://news.marketecture.tv/p/google-owns-the-auction-prebid-wants-to-take-away-the-gavel',
      linkTitle: true,
    },
  ],
  body: `
In October, Prebid proposed reversing the order of the header bidding auction. Today, Prebid picks its best bid and hands that price to Google Ad Manager, where Google's own exchange competes against it. Under the proposal, ad servers, Google's included, would instead submit bids into a final auction that Prebid runs (Sluis, 2026; Shields, 2026). Two months later, the idea has moved from a conference stage toward code, and the court order behind it is still waiting on a signature. The flip looks real. It also looks slower than the October headlines suggested. That is not a reason to wait: the framework is due to be formalized in the first quarter of 2027, and getting ready takes months.

### What has moved since October

On November 19, Prebid Server contributors opened a specification for "ad server adapters," the plumbing that lets an ad server send bids and deal details into Prebid Server. On November 26 it moved to Ready for Dev on the Prebid Server prioritization board (Prebid.org, 2026). It is a narrow piece of the larger plan, but it is the first engineering work on the flipped auction.

On November 9, analyst Karsten Weide laid out a timeline: formal adoption of the framework targeted for the first quarter of 2027, implementation in a later Prebid release, limited publisher pilots plausible during 2027, and broad adoption extending into 2028 or beyond. The pilots, he wrote, depend on technical agreement, meaningful Google participation and successful testing (Weide, 2026; Rijo, 2026c). That is one analyst's view, not a Prebid commitment.

Google has not committed to Prebid's preferred design (Shields, 2026). Google could potentially satisfy some of its integration obligations through Prebid.js, the browser version, and Weide argues that if Google supports only that route, the server-side model could struggle to gain traction (Rijo, 2026c).

### Where the court stands

Judge Brinkema's remedies decision, filed on September 2 and unsealed on September 16, did not order Google to sell AdX. It ordered Google to build integrations connecting AdX and its publisher ad server to Prebid that work in a functionally equivalent way, to let AdX bid into rival ad servers on the same terms, and to share bid data on wins and losses with publishers. A technical monitor will oversee compliance for six years, and the obligations apply globally (Schiff, 2026; Rijo, 2026a).

On October 2, the parties filed a proposed final judgment with their disagreements marked. The Justice Department wants AdX open to Prebid within six months; Google asked for twelve, plus up to 24 more months outside the US. The obligations start 60 days after the judge signs (Rijo, 2026b). As of this writing, we have found no public report that the judgment has been signed. Until it is, the clock has not started, and any appeal could add time.

Our reading: even if the judgment were signed this month, 60 days plus a six to twelve month build puts a working AdX connection somewhere between late summer 2027 and early 2028. That is the full build. The framework is due sooner, in the first quarter of 2027, and publishers who want a place in the first pilots will need to be ready by then.

### Why to prepare now

These readings are analysis, not findings from the sources.

The direction is set. A court has ordered the integrations, Prebid has a design, and engineering work has started. What is not set is the shape of Google's integration or the final spec. Rebuilding a stack now means building to a moving target.

Waiting until 2027 to start has a cost too. When pilots open and bid data starts to flow, the publishers who benefit first will be the ones ready to use it. Two things change if the flip lands. The final decision on who wins an impression moves from Google's system to an auction the publisher configures. And losing bids become visible: who showed up, how close they came, and where floors are helping or getting in the way.

So the right move is to start now and be ready by the end of the first quarter of 2027 at the latest, when the framework is due to be formalized and before pilots open. Prepare, but don't re-architect.

### The readiness list

Each step below can start this month.

1. **Know what you run.** Client-side Prebid, Prebid Server, or both, and who controls the configuration. If a partner manages your stack, ask how they plan to handle ad server bidding and who will own the bid data.
2. **Make sure buyers can find and verify you.** More transparency only pays if buyers can trace and trust your supply. Gaps in how your inventory is declared and reached show up as weaker bids, losing bids included.
3. **Decide where bid data will land.** Wins and losses need somewhere to go and someone, or something, to read them. Pick that before the volume arrives.
4. **Ask your partners about pilots.** If your managed service or main SSP plans to take part in next year's pilots, ask now whether your inventory can be included and what it would take.
5. **Don't re-architect yet.** Do the preparation now, but hold off on moving your stack until the final spec and a signed judgment are in.

**Dates to watch:** the judge's signature on the final judgment, which starts the 60-day clock; any appeal; Prebid's formal adoption of the framework, targeted for the first quarter of 2027; and whether Google commits to the server-side route or only Prebid.js.
`,
};
