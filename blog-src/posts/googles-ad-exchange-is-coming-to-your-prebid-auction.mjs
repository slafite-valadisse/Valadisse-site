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
    "A court ordered Google to open its ad exchange to Prebid, and Prebid has started building a flipped auction. Here's what changes for independent publishers, and how to be ready by early 2027.",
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
Here's the short version. A federal judge has ordered Google to open its ad exchange to Prebid, the open-source header bidding software a lot of independent publishers already run. And Prebid wants to go a step further: flip the auction.

Right now, Prebid hands its best bid to Google Ad Manager (GAM), and GAM makes the final call. Flip it, and ad servers, GAM included, bid into a final auction that Prebid runs (Sluis, 2026; Shields, 2026). In November, Prebid queued the first code for it. The framework is targeted for early 2027, and getting ready takes a few months. So the time to start is now.

### Prebid has started building it

This isn't a conference-stage idea anymore. In late November, Prebid locked the spec for the first piece, the connection that lets an ad server like GAM send bids into Prebid Server, and handed it to its developers to build (Prebid.org, 2026). Independent research firm W Media Research expects the framework to be adopted in early 2027, with first publisher pilots during 2027 and wider adoption from 2028. A lot depends on how fully Google plays along (Weide, 2026; Rijo, 2026c).

### What changes for you

Quick refresher. GAM does two jobs. It's the ad server that decides which ad runs on your page, and it houses AdX, Google's ad exchange, where buyers bid on your impressions. So the exchange competing for your inventory is also the one picking the winner. That's what the court went after.

Judge Brinkema's September ruling didn't make Google sell AdX. It ordered Google to connect AdX and its ad server to Prebid on equal terms, let AdX bid into rival ad servers, and give publishers data on the bids they win and lose. A court-appointed monitor, backed by a technical committee, will keep an eye on Google for six years, and the rules apply worldwide (Schiff, 2026; Rijo, 2026a).

Valadisse's take: if the flip lands, two things change for you. You get the final call on who wins an impression, through an auction you configure. And you finally see the losing bids: who showed up, how close they came, and where your floors help or hurt.

### Why prepare now

One catch: the order isn't final yet. On October 2, the Justice Department and Google filed a proposed final judgment that still needs the judge's signature. The Justice Department wants AdX open to Prebid within six months. Google asked for twelve, plus up to 24 more months outside the US. Either way, the clock starts 60 days after signing (Rijo, 2026b). Valadisse hasn't found any public report that it's been signed yet, and an appeal could add time.

Valadisse's take: even if the judge signs this month, a working AdX connection probably lands somewhere between late summer 2027 and early 2028. The framework comes sooner, and if you want into the first pilots, you need to be ready by then. So start now, aim to be ready by the end of the first quarter of 2027 at the latest, and don't rebuild your stack until the final spec is out.

### Five steps to start now

1. **Know what you run.** Client-side Prebid, Prebid Server or both, and who controls the setup. If a partner manages it, ask who'll own the bid data.
2. **Make sure buyers can find and verify you.** Gaps in how your inventory is declared show up as weaker bids.
3. **Decide where bid data will land.** Pick the place, and the person or tool that'll read it, before the volume shows up.
4. **Ask your partners about pilots.** Find out if your inventory can join next year's pilots and what it would take.
5. **Hold off on rebuilding.** Wait for the final spec and a signed judgment before you move anything.

**Dates to watch:** the judge's signature, which starts the 60-day clock; any appeal; Prebid's formal adoption of the framework, targeted for early 2027; and whether Google connects through Prebid Server or only through the browser version, Prebid.js, which could slow the flip (Rijo, 2026c).

### Valadisse has your back

That's a lot to track on top of running a site, and you don't have to do it alone. Valadisse keeps up with the court, the spec and the pilots, handles the prep on your behalf, and tells you when it's actually time to move. You keep your focus on your business.
`,
};
