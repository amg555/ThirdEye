import { TranscriptEntry } from '../types';

export const DEMO_TRANSCRIPT_TEXT = `David Chen: Alright, let's get started. I know everyone's busy, so let's try to keep this focused. Sarah, you want to kick us off with the Q2 roadmap update?

Sarah Kim: Sure. So based on our customer conversations and the data we've been looking at, I think we need to have a real conversation about scope for Q2. The short version is: I don't think we can ship everything we planned and I want to get everyone aligned on what's most important.

Alex Rivera: What do you mean "can't ship everything"? We scoped this in January. The technical work is well underway.

Sarah Kim: I understand, Alex, and I appreciate the work the team has done. But customer needs evolve, right? We've been hearing from our top accounts that they need the core workflow improvements more than they need Feature X.

David Chen: Sarah's right that we need to be customer-focused here. I've been in a few conversations with the enterprise team and there's definitely appetite for the core stuff.

Alex Rivera: Feature X is the core stuff, David. It's the thing that prevents the data corruption issue we've been papering over for six months. Cutting it isn't about features, it's about technical debt.

Maya Patel: Yeah, I was actually going to bring up... the reason we built Feature X into Q2 was specifically because—

David Chen: Maya, I hear you, but let's not get too in the weeds on the technical side right now. We're trying to look at this from a product and business perspective.

Sarah Kim: Right, and from a product perspective, the customer feedback has been really clear. Jordan, you've been in the design research sessions — you've heard it too, right?

Jordan Blake: Yeah, users definitely mentioned the workflow stuff. Though they also mentioned stability, which I think is related to what Alex is saying.

Sarah Kim: For sure, stability is important, but that's a different conversation. What I'm hearing from the field is that if we don't ship the workflow improvements by end of Q2, we risk losing the Acme account.

Alex Rivera: Where is that coming from? Who said that?

Sarah Kim: It's from conversations with the account team. I don't want to put specific names on it right now.

David Chen: Look, I think the Acme situation is real and it's something we need to take seriously. That's a significant ARR at stake.

Alex Rivera: I understand the business pressure, but I want to be direct: if we defer Feature X again, we are going to have a production incident. I'm not being hyperbolic. I put this in writing in February.

David Chen: Alex, I appreciate you flagging it, and we'll definitely want to address it, but maybe it belongs in a separate track? Sarah, what does the timeline look like if we go with the focused scope?

Sarah Kim: If we deprioritize Feature X, I think we can hit a June 15th ship date. That gives us two weeks of buffer before the Acme renewal.

Alex Rivera: June 15th.

Sarah Kim: I know it feels aggressive, but I think the team can do it. Maya, Alex — you know this codebase better than anyone. What do you think?

Maya Patel: I mean... we could probably hit that date for the core workflow stuff, but it would require not doing any of the refactoring we planned for the authentication module.

Alex Rivera: Fine. Sure. We can hit the date.

Jordan Blake: I just want to flag that the design work for the workflow improvements is about 70% done. We'd need another sprint to get to a state where it's actually polished.

David Chen: That's good to know, Jordan. Can you and Sarah sync on what "good enough to ship" looks like for June?

Sarah Kim: Absolutely. Jordan, let's find time this week.

Jordan Blake: Sure.

Alex Rivera: Can I ask a question? Was this decision already made before this meeting?

David Chen: What do you mean?

Alex Rivera: I mean, it feels like we're discussing something that's already been decided. Sarah came in with a very specific date and a very specific position. I'm just asking if this is a real conversation or if we're going through the motions.

David Chen: Alex, that's not fair. We're here to have a real discussion and get everyone's input. If you have concerns, I want to hear them.

Alex Rivera: I've stated my concerns. Multiple times. They're in writing. I just... okay. Fine.

Sarah Kim: I want to acknowledge that Alex has raised real technical concerns and I don't want to minimize them. What if we create a separate Q2.5 track for addressing technical debt? David, would that work from a resource perspective?

David Chen: I think that's a reasonable approach. We could look at what's feasible after the June release.

Maya Patel: What would Q2.5 actually mean in terms of timeline and resourcing? Because—

David Chen: Let's not get into the specifics right now, we can take that offline. The important thing is we agree on the Q2 direction.

Alex Rivera: Okay.

Jordan Blake: Okay.

Maya Patel: Okay.

Sarah Kim: Great. So to summarize: Q2 is focused on core workflow improvements, targeting June 15th. Technical debt items go into a Q2.5 track to be defined. Jordan and I will sync on design scope. Sound right, David?

David Chen: That's exactly right. Good discussion, everyone. Alex, Maya — I know this isn't the outcome you were hoping for, but I really do think we're making the right call for the business. Let's make it a great release.

Alex Rivera: Sure.

David Chen: Alright, let's talk about resourcing for the June push. Sarah, where do we stand on headcount?

Sarah Kim: We're actually in pretty good shape. I think the main thing is making sure Alex and Maya are fully focused on the workflow components and not context-switching.

Alex Rivera: I'll be focused.

David Chen: Great. Maya, same for you?

Maya Patel: Yes.

Jordan Blake: Should I start on the design handoff docs today or wait until Sarah and I have our sync?

David Chen: Wait until after the sync — no point doing work twice.

Jordan Blake: Makes sense.

Sarah Kim: One more thing — I want to propose that we do weekly check-ins through June to make sure we're on track. Brief, thirty minutes, just status and blockers.

David Chen: Good idea. Let's do Fridays at 10.

Alex Rivera: Fine.

Sarah Kim: Great. I'll send a calendar invite.

David Chen: Perfect. Okay, I think we're in good shape. Any other business?

Maya Patel: I had one thing — I was going to mention earlier, there's actually a way to implement the core workflow improvements that would also partially address the technical debt. It might only add a week to the timeline, but—

David Chen: That's interesting, Maya, but let's not scope-creep the discussion. Send me a write-up and I'll take a look.

Maya Patel: Sure.

David Chen: Alright, that's a wrap. Thanks everyone.`;

export const DEMO_ENTRIES: TranscriptEntry[] = DEMO_TRANSCRIPT_TEXT
  .split('\n')
  .filter(line => line.trim())
  .map((line, idx) => {
    const match = line.match(/^([^:]+):\s*(.+)$/);
    if (!match) return null;
    const [, speaker, text] = match;
    return {
      id: `entry-${idx}`,
      speaker: speaker.trim(),
      text: text.trim(),
      sequenceNumber: idx,
      wordCount: text.trim().split(/\s+/).length,
    };
  })
  .filter(Boolean) as TranscriptEntry[];
