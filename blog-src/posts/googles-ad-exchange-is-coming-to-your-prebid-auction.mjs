// Post metadata and body. Body is a small markdown subset: ### headings,
// paragraphs, numbered lists, **bold**, *italic*, [text](url).
// Run `node scripts/build-blog.mjs` after editing.
export default {
  title: "Google's ad exchange is coming to your Prebid auction. Get ready by early 2027",
  slug: 'googles-ad-exchange-is-coming-to-your-prebid-auction',
  date: '2026-12-03',
  author: 'Stephan Lafite',
  category: 'Market shifts',
  readTime: '4 min',
  excerpt:
    'A court has ordered Google to open its ad exchange to Prebid, and Prebid has queued the first code for a flipped auction. What changes for independent publishers, and how to get ready by early 2027.',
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
A federal judge has ordered Google to open its ad exchange to Prebid, the open-source header bidding software many independent publishers run. Prebid wants to go further and flip the auction. Today, Prebid hands its best bid to Google Ad Manager (GAM), which makes the final call. Under the flip, ad servers, including GAM, would bid into a final auction that Prebid runs (Sluis, 2026; Shields, 2026). In November, Prebid queued the first code for it. The framework is targeted for early 2027 and getting ready takes months, so the time to start is now.

### Prebid has started building it

On November 19, Prebid published the technical spec for "ad server adapters," the connection that lets an ad server such as GAM send bids and deals into Prebid Server, the server-side version of Prebid. A week later it was marked Ready for Dev, meaning the spec is set and waiting for Prebid's developers to build it (Prebid.org, 2026). It is a small piece, but it is the first code toward the flipped auction.

Independent research firm W Media Research expects Prebid to formally adopt the framework in the first quarter of 2027, with limited publisher pilots during 2027 and broad adoption in 2028 or later, depending largely on how fully Google takes part (Weide, 2026; Rijo, 2026c).

### What changes for you

GAM bundles two things: the ad server that decides which ad runs on your page, and AdX, Google's ad exchange, where buyers bid on your impressions. Because both sit in one product, the exchange competing for your inventory also controls the final decision.

Judge Brinkema's September ruling did not force Google to sell AdX. It ordered Google to connect AdX and its ad server to Prebid on equal terms, to let AdX bid into rival ad servers, and to give publishers data on the bids they win and lose. A court-appointed monitor, backed by a technical committee, will check Google's compliance for six years, and the rules apply worldwide (Schiff, 2026; Rijo, 2026a).

Our reading: if the flip lands, two things change. The final call on who wins an impression moves to an auction you configure. And losing bids become visible: who bid, how close they came, and where your floors help or hurt.

### Why prepare now

The order is not final yet. On October 2, the Justice Department and Google filed a proposed final judgment that still needs the judge's signature. The Justice Department wants AdX open to Prebid within six months, Google asked for twelve, plus up to 24 more months outside the US, and the obligations start 60 days after signing (Rijo, 2026b). We have found no public report that it has been signed, and an appeal could add time.

Our reading: even with a signature this month, a working AdX connection is likely between late summer 2027 and early 2028. The framework comes sooner, and publishers who want into the first pilots need to be ready by then. Start now, be ready by the end of the first quarter of 2027 at the latest, and don't rebuild your stack until the final spec is out.

### Five steps to start now

1. **Know what you run.** Client-side Prebid, Prebid Server or both, and who controls the setup. If a partner manages it, ask who will own the bid data.
2. **Make sure buyers can find and verify you.** Gaps in how your inventory is declared show up as weaker bids.
3. **Decide where bid data will land.** Pick the place, and the person or tool that will read it, before the volume arrives.
4. **Ask your partners about pilots.** Find out whether your inventory can join next year's pilots and what it would take.
5. **Hold off on rebuilding.** Wait for the final spec and a signed judgment before moving your stack.

**Dates to watch:** the judge's signature, which starts the 60-day clock; any appeal; Prebid's formal adoption of the framework, targeted for early 2027; and whether Google connects through Prebid Server or only through the browser version, Prebid.js, which could slow the flip (Rijo, 2026c).
`,
};
