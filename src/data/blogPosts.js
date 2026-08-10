const blogPosts = [
  {
    slug: 'designing-with-curiosity',
    title: 'Designing With Curiosity Instead of Certainty',
    date: 'July 2026',
    tag: 'Design Process',
    excerpt:
      'For a long time I thought good designers were the ones who always knew the right answer. The longer I do this, the more I think the opposite is true.',
    content: [
      "For a long time I thought good designers were the ones who always knew the right answer the moment they saw a problem. Open Figma, sketch the solution, move on. The longer I actually do this, the more I think the opposite is true — the designers I admire most are the ones who stay curious the longest before they commit to anything.",
      "When I started the REVO case study, my first instinct was to design a single workout-logging screen that did everything: pick an exercise, log your sets, see your rest timer, all in one view. It felt efficient on paper. It was only after sketching a few user flows and imagining someone mid-set, sweaty and impatient, that I realized cramming everything into one screen was solving my problem as a designer, not theirs as a user. Splitting exercise selection from set logging into two focused screens felt like a small decision, but it came directly from staying curious a little longer instead of shipping the first idea that looked clean.",
      "I've noticed the same pattern with MealWise. Early wireframes had a beautifully detailed analytics dashboard front and center. Great for me, since I loved looking at data. Less great for someone who just wants to log what they ate in ten seconds before their coffee gets cold. Curiosity — actually asking why someone opens the app, not just what the screen should contain — is what pushed the dashboard one tap deeper and put quick logging front and center instead.",
      "None of this is a dramatic revelation. It's just a habit I'm still building: sit with the discomfort of not knowing the answer yet, instead of reaching for the first idea that resolves it. Certainty is comfortable. Curiosity is slower, and usually better.",
    ],
  },
  {
    slug: 'wireframes-to-working-code',
    title: 'From Wireframes to Working Code: What Building My Own Portfolio Taught Me',
    date: 'August 2026',
    tag: 'Design & Development',
    excerpt:
      'I designed this entire site in Figma before writing a single line of code. Translating it into a real, responsive, working website taught me more about design than the design phase did.',
    content: [
      "I designed this entire portfolio in Figma before writing a single line of code — every spacing value, every color, every hover state planned out in a neat auto-layout frame that looked exactly right on my one screen, at my one browser width. Translating it into a real, responsive, working website taught me more about design than the design phase did.",
      "The biggest lesson was humility about pixels. A gap that looks perfectly balanced at 1440px can look like a canyon on a laptop, and cramped on a phone. I used to think 'responsive design' meant things get smaller. It actually means every spacing decision needs to scale proportionally and intentionally, not just shrink because the screen ran out of room. Watching my own hero section drift off-center because of one missing CSS rule was a small, slightly embarrassing lesson in how much of 'design' is actually just correctly wiring 'intent' into code that a browser has to interpret literally.",
      "The second lesson was about restraint. In Figma, animation is a suggestion — a prototype flow, an easing curve you imagine. In code, every animation has to be built, tuned, and then re-tuned when it turns out your '3-second dramatic reveal' actually just makes people wait. Building the mountain-line intro animation taught me that motion should earn its runtime, not just look nice in a mockup.",
      "Mostly, though, building my own site in code changed how I design for other people's engineers. I understand now why a developer might wince at a beautifully organic, hand-drawn SVG curve, or why 'just add a little padding here' is never actually 'just' anything once class names, breakpoints, and edge cases are involved. Design and development used to feel like two separate skills I was collecting. They're starting to feel like one conversation I'm having with myself.",
    ],
  },
  {
    slug: 'small-details-human-interfaces',
    title: 'The Small Details That Make Interfaces Feel Human',
    date: 'August 2026',
    tag: 'UI/UX',
    excerpt:
      "Nobody notices good micro-interactions. That's kind of the point — and exactly why they're so easy to skip, and so worth the extra effort.",
    content: [
      "Nobody notices good micro-interactions. A button that brightens slightly on hover, a card that lifts just a couple of pixels, a page that fades in instead of snapping into place — none of it gets a second thought when it's done well. That's kind of the point. And it's exactly why these details are so easy to skip when you're racing to ship something, and so worth the extra effort when you don't.",
      "I think about this a lot with hover states specifically. Early versions of this very site had buttons where only the border changed color on hover, while the text stayed the same dull grey. Technically 'interactive.' Practically, it felt lifeless — like the button wasn't sure it wanted your attention. Making the text and border shift color together, at the same time, turned out to be a tiny change with an outsized effect on how 'alive' the whole page felt.",
      "The same logic applies to loading and transition states, which I think are the most underrated part of interface design. A page that just appears is fine. A page that fades and slides gently into place feels considered, like someone thought about the moment you'd actually experience, not just the static screens in between. None of this shows up in a portfolio screenshot. All of it shows up the first time someone actually uses the thing.",
      "I don't think small details are the most important part of design — solving the right problem for the right person always comes first. But once that foundation is right, the small stuff is where craft actually becomes visible. It's the difference between a product that works and one that feels like someone cared while they were building it.",
    ],
  },
]

export default blogPosts