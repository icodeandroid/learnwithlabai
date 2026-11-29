// All Insights (blog) content lives here. Add a new object to POSTS to publish a
// new article. Nothing else needs changing: the index page and the article page
// are both generated from this data.
//
// Block types you can use inside `body`:
//   { t: "h2",     text }                         section heading
//   { t: "p",      text, lead }                   paragraph; lead:true adds the drop cap
//   { t: "ul",     items: [] }                    bulleted list
//   { t: "stats",  items: [{ big, lab, who }] }    row of stat tiles
//   { t: "pull",   text }                         pull quote
//   { t: "chart",  id }                           named chart component
//
// Inside any text you can use **bold**, *italic* and [label](https://url).

export const POSTS = [
  {
    slug: "ai-bubble-hype-vs-reality",
    title:
      "The AI Bubble: What's Hype, What's Real, and What It Costs You to Ignore It",
    // Shown on the index card and used as the meta description.
    excerpt:
      "In one week this November you could read that AI is coming for your job, and that the AI industry is about to collapse. Both stories were accurate. Here is how the money story and the technology story actually differ, with the numbers.",
    category: "Jobs & Market",
    date: "2026-11-29",
    dateLabel: "29 November 2026",
    readingTime: "9 min read",
    author: "Fatima Ali",
    featured: true,
    body: [
      {
        t: "p",
        lead: true,
        text: "In one week this November you could read that AI is coming for your job, and that the AI industry is about to collapse. Both stories were accurate. Most people read them together, decided the whole thing was noise, and went back to work.",
      },
      {
        t: "p",
        text: "That is the expensive mistake. The two headlines are not contradictory, because they are about two different things: the money going into AI, and the technology coming out of it. One of those is behaving like a bubble. The other is not.",
      },
      {
        t: "p",
        text: "This post separates them, in plain language, with the actual numbers. Then it covers the part almost nobody puts a price on: what it costs you to sit this out and wait for clarity.",
      },
      {
        t: "stats",
        items: [
          {
            big: "18%",
            lab: "How far the Nasdaq fell between early October and late November 2026",
            who: "London Business School",
          },
          {
            big: "97%",
            lab: "Probability that AI shares were in a bubble as of September 2026",
            who: "LBS and Cambridge",
          },
          {
            big: "19%",
            lab: "How far behind young workers in the most AI-exposed jobs now are",
            who: "Stanford",
          },
        ],
      },

      { t: "h2", text: "The one distinction that explains everything" },
      {
        t: "p",
        text: 'When someone says "AI is a bubble," they could mean one of two very different claims.',
      },
      {
        t: "p",
        text: "**A money bubble.** Investors have paid too much for AI companies, lent too much to build data centres, and expect revenue that will not arrive on schedule. If this is true, share prices fall, some companies fail, and jobs tied to that spending disappear.",
      },
      {
        t: "p",
        text: "**A technology bubble.** The tools themselves do not really work, adoption is theatre, and in a few years we will look back and laugh. If this is true, AI skills are worth nothing.",
      },
      {
        t: "p",
        text: "These are not the same claim, and the evidence for them is not the same strength. You can be in a severe money bubble while the technology is entirely real.",
      },
      {
        t: "p",
        text: "We have seen this exact shape before. The dot-com crash of 2000 was brutal. Fortunes vanished and famous companies died. And yet the internet was not a hoax. The people who concluded in 2001 that the web was overhyped and skipped learning it made the worst call of their careers.",
      },
      { t: "pull", text: "The crash was about share prices. The technology kept going." },

      { t: "h2", text: "The money side really does look like a bubble" },
      {
        t: "p",
        text: "This is the part where the sceptics are winning the argument, and it is worth being honest about it.",
      },
      {
        t: "p",
        text: "**The market has already started falling.** The Nasdaq dropped more than 18% between early October and late November 2026. That is not a prediction. That has happened.",
      },
      {
        t: "p",
        text: "**A serious academic study puts the odds very high.** Researchers at London Business School and Cambridge had an AI system read 795,964 articles from The Economist, going back to 1843, and scored each one for bubble language: euphoria, worry about prices, signs of speculation. As of September 2026, their model gives AI-related shares up to a 97% probability of being in a bubble, with the index sitting at or above its level at the March 2000 dot-com peak.",
      },
      {
        t: "p",
        text: '**The most senior former regulator in the US has put a date on it.** Gary Gensler ran the Securities and Exchange Commission from 2021 to 2025 and now teaches at MIT Sloan. He says the boom is already a bubble and expects it to burst before the 2028 US presidential election. His only open question is whether it brings "a soft recession or something more dramatic".',
      },
      {
        t: "p",
        text: "His reasoning is simple enough for anyone to follow. The big technology companies are spending roughly five times more on the data centres and chips behind AI than they were three years ago. Lenders have financed a huge share of that, and he thinks they will turn out to have lent too much, too quickly. He expects the giants to survive. The first to go bankrupt, he says, will be the smaller firms whose entire business is renting out AI computing power.",
      },
      {
        t: "p",
        text: '**But it is not a settled argument.** Ed Yardeni, who was Deutsche Bank\'s chief economist when the dot-com bubble burst, calls that scenario plausible and still disagrees with the conclusion. He points out that chip makers\' share prices have already dropped back into line with what those companies actually earn, and argues the air is coming out of this gradually rather than all at once: "It\'s a self-correcting bubble".',
      },
      {
        t: "p",
        text: "His sharpest point is the one worth remembering: when everybody already agrees something is a bubble, it usually does not pop the way true manias do. Real bubbles burst when nobody sees them coming.",
      },

      { t: "h2", text: "The technology side does not look like a bubble at all" },
      {
        t: "p",
        text: 'Here is where the "it\'s all hype" crowd runs out of evidence.',
      },
      {
        t: "p",
        text: "The strongest proof that AI tools actually work is not a company's marketing deck. It is the labour market. You do not get a measurable, repeatable decline in entry-level hiring across the US economy from software that does not do anything. Tulip bulbs did not reduce anyone's headcount.",
      },
      {
        t: "p",
        text: "Notice also who is saying what. Gensler, the man predicting a recession from this, is explicit that the technology itself is not going away. Yardeni, on the other side, says he believes in the underlying technology and worries only that markets have priced it wrong. The pessimist and the optimist agree on the tools. They disagree about the share prices.",
      },
      {
        t: "p",
        text: "And there is a hard physical fact underneath all of it. Speculative bubbles tend to bankrupt the investors who financed them while leaving the infrastructure standing. The railways built in the 1840s mania still carried freight after the investors were wiped out. The fibre-optic cable laid in 1999 carried the internet traffic of the 2010s. The data centres, chips and working AI systems being paid for right now do not disappear when a share price falls.",
      },

      { t: "h2", text: "What AI has actually replaced so far: no skill, only tasks" },
      {
        t: "p",
        text: "Let me give the unpopular answer first, because it is the true one. **Not a single skill has been completely replaced by AI.** Not one profession has been eliminated. If you have read otherwise, you have read marketing.",
      },
      {
        t: "p",
        text: "What has been replaced is *tasks inside jobs*. The distinction matters enormously, because a job is a bundle of maybe thirty tasks, and AI has taken a handful of them: usually the most repetitive, most templated, lowest-judgement ones.",
      },
      {
        t: "p",
        text: "The pattern is consistent. Work that gets automated looks like this: the input is text or structured data, the output follows a predictable format, there is one obvious right answer, and nobody is accountable for judgement. Think copying numbers off an invoice into a system. Writing a 500-word blog post on a generic topic. Reading a script down a phone list. Answering the first, most common question a customer asks.",
      },
      {
        t: "p",
        text: "Work that has not been automated looks the opposite: unclear inputs, no template, somebody carries the consequences if it is wrong, and the job involves convincing other humans.",
      },
      {
        t: "p",
        text: "Challenger, Gray and Christmas tracks the reasons employers give when they announce job cuts. The trend in AI-blamed cuts is steep, and it is worth seeing on its own before the caveats arrive.",
      },
      { t: "chart", id: "ai-layoffs" },
      { t: "p", text: "Now the three details almost nobody quotes:" },
      {
        t: "ul",
        items: [
          "That 121,401 is about **20% of the 617,189 cuts** announced through October. AI is not most of it.",
          "**Total announced cuts were down 44%** from the same period in 2025. The overall layoff picture improved while AI-blamed cuts rose.",
          "AI-blamed cuts **peaked in May 2026** at 38,579, about 40% of that month, then fell to just **1,265 in October**, under 3% of the month and the year's lowest.",
        ],
      },
      {
        t: "p",
        text: 'And a caveat that should make everyone slower to panic: this count records what employers *said*, not what actually happened. "AI" is a respectable thing to blame when you are cutting costs for ordinary reasons. Lightcast economist Elena Magrini put it plainly. On mass AI replacement, "we are not seeing that in the labor data".',
      },
      {
        t: "p",
        text: "One honest warning about the numbers you will see elsewhere. There are widely shared statistics claiming exact collapses in specific professions: freelance writing postings down 47%, 40% of entry-level roles gone in a single quarter. I could not trace those to a credible primary source, and I am not going to repeat them as fact. Treat any oddly precise AI job statistic with suspicion unless it names the dataset behind it.",
      },

      { t: "h2", text: "What it is targeting right now: the bottom rung of the ladder" },
      {
        t: "p",
        text: "This is the clearest, best-evidenced finding in the whole debate, and it is the one that should actually worry people.",
      },
      {
        t: "p",
        text: "Stanford's Digital Economy Lab, where Erik Brynjolfsson, Bharat Chandar and Ruyu Chen did the work, analysed ADP payroll records covering millions of American workers through June 2026. ADP processes real paychecks, so this is not a survey of opinions. It is what employers actually did.",
      },
      {
        t: "p",
        text: 'One phrase you need before the findings. A job counts as "highly exposed" to AI when a big share of its everyday tasks are things these tools can now do. A junior writer is highly exposed. A plumber is not.',
      },
      {
        t: "ul",
        items: [
          '**No mass displacement.** In their words: "We find no evidence of widespread, economy-wide job displacement".',
          "**But young workers are being squeezed hard.** Employment for 22 to 25 year olds in the jobs most exposed to AI now sits about **19% below** where it would be if it had kept pace with same-aged workers in less exposed jobs.",
          "**It is getting worse, steadily.** That gap was around 13% when they first documented it in August 2025.",
          "**Experienced workers in the identical jobs show no such gap.** Same occupation, same employer, different age, and the older worker is fine.",
          "**It works through hiring, not firing.** Companies are not sacking juniors. They are quietly not hiring them.",
          "**It hits where AI does the work for you, not where it helps you work.**",
        ],
      },
      {
        t: "p",
        text: "To their credit, the researchers also publish the ways their own finding could be weaker than it looks: the effect shrinks when you control for education, some of the gap between these groups was already opening before these AI tools existed, and it shows up more strongly in the ADP sample than in national survey data. Honest researchers tell you this. Take it seriously.",
      },
      {
        t: "p",
        text: "Still, the shape of it is hard to argue with. **AI is not demolishing the career ladder. It is removing the first rung.**",
      },
      {
        t: "p",
        text: "Think about what that means in practice. The traditional way anyone became senior was to spend two or three years doing the boring work: the junior tickets, the first drafts, the data cleaning, the calls nobody senior wanted. That work was never valuable in itself. It was the tuition fee you paid in order to learn judgement.",
      },
      {
        t: "p",
        text: "AI now does that work faster and cheaper, so the tuition route is closing, while the demand for people with judgement stays exactly where it was. The people who already climbed are fine. The people who were about to start climbing are standing in front of a wall.",
      },
      {
        t: "pull",
        text: "That is the real crisis, and it is almost the opposite of the one in the headlines.",
      },

      { t: "h2", text: "The cost of not learning" },
      {
        t: "p",
        text: "Most people reading about an AI bubble reach a comfortable conclusion: *I'll wait and see how this settles.* That feels like caution. It is actually the single most expensive position available, and here is why.",
      },
      {
        t: "p",
        text: "**The competition is not AI. It is the person next to you who uses AI.** Employment fell in jobs where AI does the task instead of the person. It did not fall where AI helps the person do the task. Same technology, opposite outcome, and what decides which one you are is whether you know how to work with the tool.",
      },
      {
        t: "p",
        text: "Nobody is going to replace you with a machine. Someone is going to replace you with a colleague who does your job and the work of two other people, because they learned to hand off the repetitive half of it.",
      },
      {
        t: "p",
        text: "**The penalty does not arrive as a pay cut. It arrives as silence.** Stanford found the change showed up in who got hired, not in anyone's pay. Nobody's salary was cut for not knowing how to use these tools. They simply were not hired. A pay cut is a warning you can respond to, whereas not being shortlisted gives you no signal at all. You just notice, eventually, that the calls stopped coming.",
      },
      {
        t: "p",
        text: "**And a bursting bubble makes the skill more valuable, not less.** This is the part people get backwards. Think about what a correction actually does:",
      },
      {
        t: "ul",
        items: [
          "Computing power and AI tools get **cheaper**, because far too much of it was built and now has to be sold.",
          "The infrastructure stays standing. The data centres do not get demolished when a share price falls.",
          "Companies come under **cost pressure**, which makes them want fewer people who can each do more. That is exactly a demand for people who can use these tools.",
          "The hype money leaves, so **demonstrated ability starts beating buzzwords** in hiring.",
        ],
      },
      {
        t: "p",
        text: "After 2000, the people who had actually learned to build for the web spent the next decade being in demand. The people who had decided the internet was a fad spent it catching up. Nothing about that has changed.",
      },
      {
        t: "p",
        text: "Waiting does not keep your options open. It just makes the eventual catch-up longer and more expensive. The bubble question is about where to put your money. The learning question is about where to put your time, and the answer to the second one does not depend on the answer to the first.",
      },

      { t: "h2", text: "The short version" },
      {
        t: "p",
        text: "The money in AI is probably a bubble, and it has already started correcting. The technology is not a bubble, and the evidence for that keeps strengthening. Nobody's whole profession has been replaced; plenty of people's junior tasks have been. The people being hurt right now are not the experienced. They are the ones trying to get in.",
      },
      { t: "pull", text: "The market may well crash. The skill will not." },
    ],
    sources: [
      {
        label: "Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence",
        href: "https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/",
        note: "Brynjolfsson, Chandar and Chen, Stanford Digital Economy Lab, revised 12 August 2026.",
      },
      {
        label: "New research suggests AI bubble bursting and to expect major market collapse",
        href: "https://www.london.edu/think/ai-bubble-about-to-burst",
        note: "London Business School, on research by Grotteria, Monteiro and Yannelis.",
      },
      {
        label: "Gary Gensler Says the Tech Boom Is 'Already a Bubble,' and a Recession Could Be Next",
        href: "https://www.inc.com/brian-contreras/gary-gensler-sec-tech-boom-ai-bubble-recession/91437201",
        note: "Inc., November 2026.",
      },
      {
        label: "AI bubble will likely burst and cause a recession by 2028 election",
        href: "https://www.cnn.com/2026/11/16/economy/ai-bubble-anthropic-ipo-recession",
        note: "CNN, 16 November 2026.",
      },
      {
        label: "AI blamed for 121,401 job cuts, but the labor data isn't buying it",
        href: "https://www.hcamag.com/us/specialization/transformation/ai-blamed-for-121401-job-cuts-but-the-labor-data-isnt-buying-it/594129",
        note: "HRD, on Challenger, Gray and Christmas data through October 2026.",
      },
    ],
  },
];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}

export function getPosts() {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}
