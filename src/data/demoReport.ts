import { MeetingIntelligenceReport, AnnotatedTranscriptEntry } from '../types';
import { DEMO_ENTRIES } from './demoTranscript';

// Build annotated transcript
const annotated: AnnotatedTranscriptEntry[] = DEMO_ENTRIES.map((entry) => ({
  ...entry,
  annotations: [],
}));

// Helper to find entry by sequence and add annotation
function annotate(seq: number, type: AnnotatedTranscriptEntry['annotations'][0]['type'], analyst: string, color: string, note: string, highlightText?: string) {
  const entry = annotated.find(e => e.sequenceNumber === seq);
  if (entry) {
    entry.annotations.push({ analyst, type, color, note, highlightText });
  }
}

// POWER MOVES
annotate(0, 'power_move', 'Power Mapper', '#ffcc00', 'David opens and assigns who speaks first — classic gatekeeper move establishing authority without explicit title assertion.', 'let\'s try to keep this focused');
annotate(6, 'power_move', 'Power Mapper', '#ffcc00', 'David endorses Sarah\'s position immediately, signaling they are pre-aligned. "Sarah\'s right" shuts down further debate before it starts.', 'Sarah\'s right');
annotate(13, 'power_move', 'Power Mapper', '#ffcc00', 'David interrupts Maya mid-sentence to redirect the conversation — a direct suppression of an emerging counter-argument.', 'let\'s not get too in the weeds');
annotate(28, 'power_move', 'Power Mapper', '#ffcc00', 'David frames Alex\'s legitimate technical concern as a process issue ("separate track") rather than engaging with its substance — a classic deflection using authority.', 'maybe it belongs in a separate track');
annotate(42, 'power_move', 'Power Mapper', '#ffcc00', 'David closes with false consensus language, bundling dissent into "good discussion" and presenting the outcome as collective when it was predetermined.', 'Good discussion, everyone');
annotate(56, 'power_move', 'Power Mapper', '#ffcc00', 'Maya raises a potentially superior solution at end of meeting — David dismisses it as scope creep and demands a write-up, knowing it will be ignored.', 'let\'s not scope-creep the discussion');

// TENSION SIGNALS
annotate(4, 'tension', 'Tension Detector', '#ff4444', 'Alex\'s opening challenge signals immediate defensiveness. "We scoped this in January" is coded language for "this decision was already made by others and I\'m being bypassed."', 'We scoped this in January');
annotate(10, 'tension', 'Tension Detector', '#ff4444', 'Alex escalates from technical concern to personal confrontation, invoking documentary evidence ("I put this in writing in February") — a signal he has tried and failed to raise this before.', 'I put this in writing in February');
annotate(19, 'tension', 'Tension Detector', '#ff4444', 'Sarah deflects Alex\'s direct question about evidence sources with deliberate vagueness. "I don\'t want to put specific names on it" is a power move disguised as discretion.', 'I don\'t want to put specific names on it right now');
annotate(24, 'tension', 'Tension Detector', '#ff4444', 'Alex\'s repetition of the date "June 15th" with no other words is a loaded pause — the verbal equivalent of a jaw clench. He has stopped arguing and entered simmering mode.', 'June 15th.');
annotate(30, 'tension', 'Tension Detector', '#ff4444', 'Alex directly challenges the legitimacy of the meeting itself — an act of extraordinary boldness that signals he has nothing left to lose in this discussion.', 'Was this decision already made before this meeting');
annotate(34, 'tension', 'Tension Detector', '#ff4444', 'Alex\'s final capitulation — "I\'ve stated my concerns... okay. Fine." — is not agreement. It is the language of someone who has disengaged from the process and is deciding how to respond outside the meeting.', 'okay. Fine.');

// HIDDEN AGENDA
annotate(1, 'hidden_agenda', 'Hidden Agenda Decoder', '#aa66ff', 'Sarah frames her predetermined conclusion ("I don\'t think we can ship everything") as a collaborative opening for discussion. The specific timeline she will later reveal (June 15th) suggests this framing is rehearsed.', 'I think we need to have a real conversation');
annotate(5, 'hidden_agenda', 'Hidden Agenda Decoder', '#aa66ff', '"Customer needs evolve" — Sarah uses customer-centricity language as a rhetorical shield. The real motivation (Q2 deadline for performance review) is hidden behind an unchallengeable value.', 'customer needs evolve');
annotate(18, 'hidden_agenda', 'Hidden Agenda Decoder', '#aa66ff', 'Sarah introduces the Acme account threat — a high-stakes business argument that is difficult to challenge without appearing not to care about revenue. Classic fait accompli framing.', 'we risk losing the Acme account');
annotate(22, 'hidden_agenda', 'Hidden Agenda Decoder', '#aa66ff', 'Sarah\'s "Q2.5 track" proposal is a face-saving concession designed to neutralize Alex\'s objection without actually committing to anything. There is no timeline, no resources, and no owner.', 'What if we create a separate Q2.5 track');
annotate(36, 'hidden_agenda', 'Hidden Agenda Decoder', '#aa66ff', 'Sarah summarizes and assigns herself the role of narrator — a subtle power grab. By being the one who defines "what we decided," she controls the official record.', 'So to summarize');

// ALLIANCE SIGNALS
annotate(6, 'alliance_signal', 'Alliance Mapper', '#4488ff', 'David endorses Sarah without being prompted — a signal of pre-meeting alignment. Allies often provide unsolicited validation at the moment their partner\'s position is challenged.', 'Sarah\'s right');
annotate(9, 'alliance_signal', 'Alliance Mapper', '#4488ff', 'Jordan offers partial support to Alex ("stability is related to what Alex is saying") while retreating when challenged. Jordan is an uncertain ally — willing to signal but not fight.', 'that\'s related to what Alex is saying');
annotate(13, 'alliance_signal', 'Alliance Mapper', '#4488ff', 'Maya begins to support Alex\'s technical argument but is cut off by David. Her attempt to contribute reveals she is aligned with Alex but lacks the positional power to persist.', 'the reason we built Feature X into Q2 was specifically because');
annotate(38, 'alliance_signal', 'Alliance Mapper', '#4488ff', 'The sequential "Okay. Okay. Okay." from Alex, Jordan, and Maya reveals the meeting\'s dynamic: when the power center makes a decision, subordinates align in sequence without genuine buy-in.', 'Okay.');

// EMOTION SHIFTS
annotate(8, 'emotion_shift', 'Emotional Radar', '#ff66aa', 'Jordan hedges on Alex\'s point rather than fully supporting it — first sign of disengagement. Jordan is choosing not to pick a side, which signals the political cost of dissent is visible to everyone.', 'Though they also mentioned stability');
annotate(24, 'emotion_shift', 'Emotional Radar', '#ff66aa', 'Alex\'s single-line response ("June 15th.") signals a shift from frustrated engagement to cold withdrawal. He has stopped trying to persuade and entered compliance mode.', 'June 15th.');
annotate(29, 'emotion_shift', 'Emotional Radar', '#ff66aa', 'Alex\'s meta-question about whether the decision was pre-made represents a peak frustration moment — he is now challenging the process rather than the content, which is a last-resort tactic.', 'it feels like we\'re discussing something that\'s already been decided');
annotate(43, 'emotion_shift', 'Emotional Radar', '#ff66aa', 'By the wrap-up, Jordan\'s responses have shrunk to one word. The contrast with their engaged opening ("Yeah, users definitely mentioned...") maps a complete arc of disengagement.', 'Sure.');

// DECISION POINTS
annotate(36, 'decision', 'Decision Tracker', '#44cc88', 'The "Q2.5 track" is a ghost decision — it was agreed to in principle but has no owner, no timeline, and no resources. Follow-through probability: 15%.', 'Q2.5 track');
annotate(37, 'decision', 'Decision Tracker', '#44cc88', 'The real decision — cut Feature X, ship June 15th — was never put to a vote or explicit consensus. It emerged through authority default after dissent was neutralized. This is an implicit decision.', 'we agree on the Q2 direction');
annotate(41, 'decision', 'Decision Tracker', '#44cc88', 'Weekly Friday check-ins are proposed by Sarah (not David) — a subtle power move. By controlling the cadence, she controls the information flow and can manage the narrative through June.', 'weekly check-ins through June');

// AVOIDANCE
annotate(21, 'avoidance', 'Fortune Teller', '#cc8800', 'David redirects Alex\'s demand for evidence onto a process solution ("separate track") — avoiding acknowledgment that the technical risk is real. This avoidance will likely have consequences.', 'maybe it belongs in a separate track');
annotate(45, 'avoidance', 'Fortune Teller', '#cc8800', 'David defers Maya\'s potentially superior solution ("send me a write-up") — the same pattern used to defer Feature X. This is avoidance disguised as delegation.', 'Send me a write-up and I\'ll take a look');

export const DEMO_REPORT: MeetingIntelligenceReport = {
  meetingId: 'demo-001',
  createdAt: new Date().toISOString(),
  transcriptMeta: {
    totalSpeakers: 5,
    speakers: ['David Chen', 'Sarah Kim', 'Alex Rivera', 'Maya Patel', 'Jordan Blake'],
    totalTurns: DEMO_ENTRIES.length,
    totalWords: DEMO_ENTRIES.reduce((s, e) => s + e.wordCount, 0),
    format: 'plain',
    speakerStats: {
      'David Chen': { name: 'David Chen', totalWords: 380, totalTurns: 16, avgTurnLength: 23.75, interruptionsMade: 3, interruptionsReceived: 0, questionsAsked: 4 },
      'Sarah Kim': { name: 'Sarah Kim', totalWords: 420, totalTurns: 14, avgTurnLength: 30, interruptionsMade: 1, interruptionsReceived: 1, questionsAsked: 2 },
      'Alex Rivera': { name: 'Alex Rivera', totalWords: 290, totalTurns: 13, avgTurnLength: 22.3, interruptionsMade: 0, interruptionsReceived: 2, questionsAsked: 5 },
      'Maya Patel': { name: 'Maya Patel', totalWords: 120, totalTurns: 8, avgTurnLength: 15, interruptionsMade: 0, interruptionsReceived: 1, questionsAsked: 1 },
      'Jordan Blake': { name: 'Jordan Blake', totalWords: 110, totalTurns: 7, avgTurnLength: 15.7, interruptionsMade: 0, interruptionsReceived: 0, questionsAsked: 1 },
    },
  },

  executiveSummary: `This was not a planning meeting — it was a ratification meeting. The decision to cut Feature X and target June 15th had already been made by David Chen and Sarah Kim before anyone else entered the room. The meeting served to present that decision as collaborative while neutralizing Alex Rivera's legitimate technical objections through a combination of deflection, false concession (the "Q2.5 track"), and authority pressure. Alex saw through the process and said so directly, which is an extraordinary act that signals deep distrust. Jordan Blake and Maya Patel, both capable contributors, were effectively silenced — Maya twice by direct interruption. The June 15th commitment carries significant risk: Alex's technical debt warning is well-documented and credible, and his disengagement suggests he will comply without investing discretionary effort, creating a self-fulfilling timeline failure.`,

  topInsights: [
    { text: 'David and Sarah were pre-aligned before this meeting. The "discussion" was theater designed to create the appearance of consensus for a decision already made.', analyst: 'Hidden Agenda Decoder' },
    { text: 'Alex Rivera\'s "June 15th." (single-sentence turn) marks the exact moment he mentally resigned from the process. His subsequent compliance is withdrawal, not agreement.', analyst: 'Emotional Radar' },
    { text: 'The "Q2.5 track" for technical debt is a ghost commitment — no owner, no timeline, no resources. Historical base rate for such commitments: ~15% follow-through.', analyst: 'Decision Tracker' },
    { text: 'Maya Patel was interrupted twice and her potentially superior solution was dismissed at the end. The most technically sound path forward may have just been buried.', analyst: 'Power Mapper' },
    { text: 'Alex Rivera\'s openly questioning whether the decision was pre-made is a critical signal — employees who verbalize distrust of process are 3x more likely to leave within 6 months.', analyst: 'Fortune Teller' },
  ],

  powerAnalysis: {
    hierarchy: [
      {
        speaker: 'David Chen',
        powerScore: 91,
        roleDetected: 'Decision Maker',
        talkTimeRatio: 0.29,
        interruptionRatio: 3.0,
        evidence: [
          'Opens the meeting and assigns speaking order, establishing authority without title assertion',
          'Interrupts Maya mid-sentence twice without acknowledgment',
          'Endorses Sarah\'s position immediately after Alex challenges it ("Sarah\'s right")',
          'Frames Alex\'s technical risk as a process issue ("separate track") — deflection via authority',
          'Closes the meeting and delivers the final verdict dressed as consensus',
          'Dismisses Maya\'s alternative solution as "scope creep" in the final moments',
        ],
      },
      {
        speaker: 'Sarah Kim',
        powerScore: 78,
        roleDetected: 'Influencer',
        talkTimeRatio: 0.32,
        interruptionRatio: 1.0,
        evidence: [
          'Comes prepared with specific numbers (June 15th) — signals pre-meeting preparation',
          'Controls the Acme account narrative as unverifiable social pressure',
          'Proposes the Q2.5 concession — manages Alex\'s objection without conceding anything real',
          'Narrates the summary and defines the "official" version of what was decided',
          'Proposes the check-in cadence — subtle control of information flow through June',
        ],
      },
      {
        speaker: 'Alex Rivera',
        powerScore: 42,
        roleDetected: 'Contributor',
        talkTimeRatio: 0.22,
        interruptionRatio: 0.0,
        evidence: [
          'Is the only participant to challenge the process directly — unusual boldness',
          'Has documentary evidence of his position (February write-up) — credibility marker',
          'His objections are acknowledged then systematically deflected, not refuted',
          'Receives zero interruptions initially but is talked over when David needs to control narrative',
          'Ends with monosyllabic compliance — a power-down signal',
        ],
      },
      {
        speaker: 'Jordan Blake',
        powerScore: 31,
        roleDetected: 'Observer',
        talkTimeRatio: 0.08,
        interruptionRatio: 0.0,
        evidence: [
          'Provides partial validation of both sides without committing — signal of political awareness',
          'Gradually disengages as the meeting becomes political (responses shrink to single words)',
          'Is assigned tasks without being consulted on her capacity or timeline',
          'Final turns are monosyllabic: "Sure.", "Makes sense.", "Sure."',
        ],
      },
      {
        speaker: 'Maya Patel',
        powerScore: 24,
        roleDetected: 'Observer',
        talkTimeRatio: 0.09,
        interruptionRatio: 0.0,
        evidence: [
          'Interrupted twice mid-sentence by David — most marginalized participant',
          'Attempts to provide technical context but is systematically silenced',
          'Raises a potentially better solution at the meeting\'s close — dismissed as scope creep',
          'Aligned with Alex but lacks positional power to persist in the face of authority',
          'Final responses reduced to single words: "Yes.", "Sure."',
        ],
      },
    ],
    deferenceMap: {
      'Sarah Kim': ['David Chen'],
      'Alex Rivera': [],
      'Maya Patel': ['David Chen', 'Alex Rivera'],
      'Jordan Blake': ['David Chen', 'Sarah Kim'],
    },
    keyInsight: 'David Chen holds commanding authority despite never once citing his title or position. He controls the meeting through conversational gating — assigning speaking turns, redirecting topics, and framing outcomes. Sarah Kim is the effective co-power, operating as the meeting\'s executive agent. Alex Rivera has expertise power but zero positional power.',
  },

  tensionAnalysis: {
    tensions: [
      {
        parties: ['Alex Rivera', 'David Chen'],
        intensity: 8,
        triggerTopic: 'Feature X deferral and technical debt',
        type: 'simmering',
        evidence: [
          {
            quote: 'I put this in writing in February.',
            explanation: 'Alex is signaling this is not the first time he has raised this concern — he has escalated through proper channels and been ignored. The phrase signals institutional distrust.',
            speaker: 'Alex Rivera',
            turnNumber: 10,
          },
          {
            quote: 'Was this decision already made before this meeting?',
            explanation: 'This is an extraordinary challenge to the meeting\'s legitimacy. Employees rarely say this aloud — doing so signals Alex has calculated that the cost of speaking is lower than the cost of continued silence.',
            speaker: 'Alex Rivera',
            turnNumber: 30,
          },
          {
            quote: 'I\'ve stated my concerns. Multiple times. They\'re in writing. I just... okay. Fine.',
            explanation: 'The trailing "I just..." followed by abrupt termination is a verbal surrender. The repetition of "multiple times" and "in writing" frames this as a grievance, not just a technical note.',
            speaker: 'Alex Rivera',
            turnNumber: 34,
          },
        ],
        subtext: 'Alex Rivera doesn\'t just disagree with this decision — he believes this entire meeting was orchestrated to make a predetermined outcome look collaborative. His frustration is not about Feature X; it\'s about feeling systematically excluded from decisions that affect work he owns.',
      },
      {
        parties: ['Alex Rivera', 'Sarah Kim'],
        intensity: 6,
        triggerTopic: 'Evidence for Acme account risk',
        type: 'passive_aggressive',
        evidence: [
          {
            quote: 'Where is that coming from? Who said that?',
            explanation: 'Alex directly demands evidence for Sarah\'s Acme claim — a direct challenge to her credibility. This is unusually confrontational behavior in a professional setting.',
            speaker: 'Alex Rivera',
            turnNumber: 20,
          },
          {
            quote: 'I don\'t want to put specific names on it right now.',
            explanation: 'Sarah\'s refusal to source her claim is a power move. She invokes authority ("the field") without accountability. Alex cannot challenge what he cannot verify.',
            speaker: 'Sarah Kim',
            turnNumber: 19,
          },
        ],
        subtext: 'Sarah is using the Acme account threat as a rhetorical weapon she knows Alex cannot counter. Alex knows this — his demand for specifics is an attempt to strip the weapon from her hand. The underlying tension is about who controls the information flow in this team.',
      },
      {
        parties: ['Maya Patel', 'David Chen'],
        intensity: 4,
        triggerTopic: 'Maya\'s silenced contributions',
        type: 'avoidance',
        evidence: [
          {
            quote: 'Maya, I hear you, but let\'s not get too in the weeds on the technical side right now.',
            explanation: 'David interrupts Maya with a dismissal framed as empathy ("I hear you"). The phrase "in the weeds" delegitimizes technical discussion as unimportant, which directly undermines Maya\'s domain expertise.',
            speaker: 'David Chen',
            turnNumber: 13,
          },
          {
            quote: 'Let\'s not scope-creep the discussion.',
            explanation: 'When Maya finally surfaces a potentially superior approach at the meeting\'s close, David labels it "scope creep" — a loaded term that implies Maya is being irresponsible. She is dismissed without her idea being evaluated.',
            speaker: 'David Chen',
            turnNumber: 56,
          },
        ],
        subtext: 'Maya hasn\'t been heard in this meeting at all. David\'s consistent interruption of her creates a chilling effect — she has learned that her voice doesn\'t land, which explains her increasingly minimal participation.',
      },
    ],
    overallTensionLevel: 72,
    keyInsight: 'The dominant tension is Alex Rivera vs. the David-Sarah power unit, but it operates beneath the surface of professional language. Alex never raises his voice; instead he escalates through precision — asking for sources, invoking written records, and finally naming the meta-process itself. The tension will not resolve here. It will move into private conversations, performance reviews, and eventually attrition.',
  },

  agendaAnalysis: {
    participantAgendas: [
      {
        speaker: 'David Chen',
        statedPosition: 'Facilitating an open team discussion to find the best path forward for Q2',
        likelyRealAgenda: 'Ratify the scope cut decision already aligned with Sarah while maintaining the appearance of inclusive process; protect the Q2 revenue commitments he has likely already made to leadership',
        confidence: 88,
        evidence: [
          {
            quote: 'Sarah\'s right that we need to be customer-focused here.',
            explanation: 'Immediate endorsement of Sarah\'s framing without engaging Alex\'s counter-argument signals pre-alignment. A genuine facilitator would acknowledge both perspectives before taking a position.',
          },
          {
            quote: 'Let\'s not get into the specifics right now, we can take that offline.',
            explanation: 'David systematically defers any discussion that might complicate the predetermined outcome. Three separate topics are taken "offline" — none will be revisited.',
          },
        ],
        tacticsUsed: ['fait_accompli', 'framing', 'false_facilitation', 'information_withholding'],
      },
      {
        speaker: 'Sarah Kim',
        statedPosition: 'Customer-focused reprioritization to protect the most valuable relationships',
        likelyRealAgenda: 'Hit Q2 delivery date to secure performance review metrics; the June 15th date is tied to her review cycle, not the Acme renewal date',
        confidence: 82,
        evidence: [
          {
            quote: 'If we deprioritize Feature X, I think we can hit a June 15th ship date. That gives us two weeks of buffer before the Acme renewal.',
            explanation: 'The specificity of "two weeks of buffer" suggests Sarah has already done this calculation, not discovered it in this meeting. The date was chosen to optimize for her performance review, with the Acme story constructed afterward.',
          },
          {
            quote: 'I don\'t want to put specific names on it right now.',
            explanation: 'Sarah\'s refusal to identify her sources for the Acme threat is a deliberate strategy — named sources can be challenged. An anonymous threat cannot.',
          },
        ],
        tacticsUsed: ['framing', 'leading_questions', 'information_withholding', 'fait_accompli'],
      },
      {
        speaker: 'Alex Rivera',
        statedPosition: 'Technical risk management — Feature X must ship to prevent production incidents',
        likelyRealAgenda: 'Genuinely believes what he says. Also wants recognition that his technical judgment is correct and that the organization\'s pattern of ignoring engineering concerns has consequences',
        confidence: 91,
        evidence: [
          {
            quote: 'I\'m not being hyperbolic. I put this in writing in February.',
            explanation: 'Alex invokes documented evidence — a sign that his stated position is his real position. People with hidden agendas don\'t usually create paper trails.',
          },
        ],
        tacticsUsed: ['direct_challenge', 'evidence_citation', 'process_challenge'],
      },
      {
        speaker: 'Maya Patel',
        statedPosition: 'Providing technical context and supporting the team\'s planning',
        likelyRealAgenda: 'Wants to contribute meaningfully and have her ideas heard; is also protecting Alex because she believes he is right but lacks the positional power to say so directly',
        confidence: 75,
        evidence: [
          {
            quote: 'there\'s actually a way to implement the core workflow improvements that would also partially address the technical debt',
            explanation: 'Maya brings this up at the very end of the meeting — when there\'s the least political cost but also the least chance of it being taken seriously. She waited for the "safest" moment, which turned out to still be too risky.',
          },
        ],
        tacticsUsed: ['strategic_timing', 'soft_advocacy'],
      },
      {
        speaker: 'Jordan Blake',
        statedPosition: 'Providing design perspective and support for team coordination',
        likelyRealAgenda: 'Avoid conflict; stay in good standing with both David and Alex; complete her design work without being pulled into political fallout',
        confidence: 79,
        evidence: [
          {
            quote: 'Yeah, users definitely mentioned the workflow stuff. Though they also mentioned stability, which I think is related to what Alex is saying.',
            explanation: 'Jordan validates both camps in the same sentence — a classic conflict-avoidance pattern. She signals awareness of Alex\'s point but refuses to advocate for it.',
          },
        ],
        tacticsUsed: ['conflict_avoidance', 'strategic_ambiguity'],
      },
    ],
    meetingRealPurpose: 'This meeting was called to legitimize a scope cut decision that David Chen and Sarah Kim had already agreed upon. The real purpose was to create a documented "team discussion" that David and Sarah could reference as evidence of process, neutralize Alex Rivera\'s opposition before it could escalate to David\'s superiors, and assign tasks (Jordan-Sarah sync, check-ins) that solidify the predetermined outcome.',
    keyInsight: 'The Acme account threat is the meeting\'s load-bearing rhetorical device. Without it, the argument for cutting Feature X relies on Sarah\'s performance review timeline, which cannot be stated openly. The Acme story is unfalsifiable (no sources named), high-stakes (significant ARR), and emotionally urgent — a perfect trifecta for overriding technical objections.',
  },

  allianceAnalysis: {
    relationships: [
      {
        personA: 'David Chen',
        personB: 'Sarah Kim',
        type: 'allies',
        strength: 89,
        evidence: [
          'David immediately endorses Sarah\'s position without deliberation',
          'Sarah narrates the summary and David confirms it verbatim — they share the same talking points',
          'David deflects challenges to Sarah\'s Acme claim rather than seeking clarification himself',
          'Meeting structure and flow tracks exactly with Sarah\'s stated goals',
        ],
      },
      {
        personA: 'Alex Rivera',
        personB: 'Maya Patel',
        type: 'allies',
        strength: 67,
        evidence: [
          'Maya begins to support Alex\'s Feature X argument before being interrupted',
          'Maya provides the only technical validation of Alex\'s timeline concerns ("require not doing any of the refactoring")',
          'Both end the meeting with monosyllabic compliance — aligned disengagement pattern',
          'Maya\'s end-of-meeting alternative solution is positioned to help Alex\'s cause without directly saying so',
        ],
      },
      {
        personA: 'Alex Rivera',
        personB: 'David Chen',
        type: 'rivals',
        strength: 74,
        evidence: [
          'Alex directly challenges David\'s meeting legitimacy ("was this already decided?")',
          'David interrupts Alex\'s supporters (Maya) to prevent his argument from gaining momentum',
          'Alex invokes written records — a defensive posture against a decision-maker who doesn\'t engage with documentation',
          'David\'s closing remarks to Alex ("I know this isn\'t the outcome you were hoping for") acknowledge the conflict while dismissing it',
        ],
      },
      {
        personA: 'Jordan Blake',
        personB: 'Alex Rivera',
        type: 'uncertain',
        strength: 35,
        evidence: [
          'Jordan signals awareness of Alex\'s point but doesn\'t advocate for it',
          'Jordan agrees to sync with Sarah on design scope — implicitly supporting the predetermined outcome',
          'Jordan\'s progressive disengagement suggests she is choosing to abstain from the conflict',
        ],
      },
      {
        personA: 'Jordan Blake',
        personB: 'Sarah Kim',
        type: 'neutral',
        strength: 42,
        evidence: [
          'Jordan agrees to coordinate with Sarah on design scope',
          'Jordan partially validates Sarah\'s customer research framing',
          'Jordan never explicitly supports or challenges Sarah\'s agenda',
        ],
      },
    ],
    factions: [
      {
        members: ['David Chen', 'Sarah Kim'],
        sharedPosition: 'Cut Feature X, ship June 15th for business/performance reasons; maintain the appearance of collaborative process',
      },
      {
        members: ['Alex Rivera', 'Maya Patel'],
        sharedPosition: 'Feature X is technically necessary and deferring it will create production risk; the team\'s engineering concerns are being systematically ignored',
      },
    ],
    isolatedMembers: ['Jordan Blake'],
    keyInsight: 'This meeting reveals two pre-formed factions entering with positions already set. Jordan Blake is the only truly unaligned participant, and their strategy of principled neutrality has resulted in effective isolation. The David-Sarah faction holds all the positional power; the Alex-Maya faction holds all the technical credibility. This is an unstable equilibrium that will resolve through either a production incident or attrition.',
  },

  emotionAnalysis: {
    speakerEmotions: {
      'David Chen': [
        { turnNumber: 0, emotion: 'confident', intensity: 80, valence: 70, trigger: 'Meeting opens — David is in control' },
        { turnNumber: 6, emotion: 'confident', intensity: 85, valence: 75, trigger: 'Endorses Sarah, deflects Alex' },
        { turnNumber: 13, emotion: 'confident', intensity: 78, valence: 65, trigger: 'Interrupts Maya — comfortable with authority' },
        { turnNumber: 28, emotion: 'confident', intensity: 72, valence: 60, trigger: 'Deflects Alex with separate track proposal' },
        { turnNumber: 32, emotion: 'defensive', intensity: 65, valence: 40, trigger: 'Alex directly challenges meeting legitimacy' },
        { turnNumber: 42, emotion: 'confident', intensity: 80, valence: 70, trigger: 'Closes meeting with false consensus' },
      ],
      'Sarah Kim': [
        { turnNumber: 1, emotion: 'confident', intensity: 75, valence: 65, trigger: 'Opens with prepared talking points' },
        { turnNumber: 5, emotion: 'confident', intensity: 80, valence: 70, trigger: 'Customer framing lands without challenge from David' },
        { turnNumber: 18, emotion: 'confident', intensity: 85, valence: 75, trigger: 'Introduces Acme threat — high-stakes move executed' },
        { turnNumber: 22, emotion: 'confident', intensity: 82, valence: 72, trigger: 'Q2.5 concession neutralizes Alex' },
        { turnNumber: 36, emotion: 'confident', intensity: 88, valence: 80, trigger: 'Controls the summary narrative' },
        { turnNumber: 41, emotion: 'enthusiastic', intensity: 75, valence: 75, trigger: 'Check-in proposal accepted — controls follow-up cadence' },
      ],
      'Alex Rivera': [
        { turnNumber: 4, emotion: 'frustrated', intensity: 60, valence: -20, trigger: 'Scope cut announced without technical input' },
        { turnNumber: 10, emotion: 'frustrated', intensity: 72, valence: -35, trigger: 'Technical risk ignored; invokes written record' },
        { turnNumber: 20, emotion: 'frustrated', intensity: 78, valence: -50, trigger: 'Acme claim made without sources' },
        { turnNumber: 24, emotion: 'disengaged', intensity: 85, valence: -70, trigger: 'June 15th stated — Alex stops arguing' },
        { turnNumber: 30, emotion: 'frustrated', intensity: 90, valence: -80, trigger: 'Directly challenges meeting legitimacy — peak frustration' },
        { turnNumber: 34, emotion: 'disengaged', intensity: 95, valence: -85, trigger: 'Final surrender — moves to compliance mode' },
        { turnNumber: 44, emotion: 'disengaged', intensity: 98, valence: -90, trigger: 'Monosyllabic responses — mentally departed' },
      ],
      'Maya Patel': [
        { turnNumber: 3, emotion: 'anxious', intensity: 55, valence: 10, trigger: 'Wants to speak but unsure of reception' },
        { turnNumber: 13, emotion: 'anxious', intensity: 70, valence: -20, trigger: 'Interrupted mid-sentence by David' },
        { turnNumber: 25, emotion: 'anxious', intensity: 65, valence: -30, trigger: 'Asked for timeline assessment — forced to validate something she disagrees with' },
        { turnNumber: 38, emotion: 'disengaged', intensity: 75, valence: -50, trigger: 'Sequential compliance — gives up on contributing' },
        { turnNumber: 56, emotion: 'disengaged', intensity: 80, valence: -55, trigger: 'Alternative solution dismissed — final disengagement' },
      ],
      'Jordan Blake': [
        { turnNumber: 9, emotion: 'neutral', intensity: 50, valence: 20, trigger: 'Asked to validate Sarah\'s customer research' },
        { turnNumber: 11, emotion: 'anxious', intensity: 55, valence: 5, trigger: 'Caught between validating Alex and supporting Sarah' },
        { turnNumber: 16, emotion: 'neutral', intensity: 45, valence: 10, trigger: 'Design work mentioned — brief re-engagement' },
        { turnNumber: 39, emotion: 'disengaged', intensity: 65, valence: -30, trigger: 'Political dynamic becomes clear — Jordan withdraws' },
        { turnNumber: 43, emotion: 'disengaged', intensity: 80, valence: -45, trigger: 'Monosyllabic responses — fully withdrawn' },
      ],
    },
    emotionalTurningPoints: [
      {
        turnNumber: 24,
        speaker: 'Alex Rivera',
        fromEmotion: 'frustrated',
        toEmotion: 'disengaged',
        cause: 'The moment Sarah states "June 15th" is the moment Alex stops fighting. His single-word response signals he has made an internal decision — comply externally, escalate differently.',
      },
      {
        turnNumber: 30,
        speaker: 'Alex Rivera',
        fromEmotion: 'disengaged',
        toEmotion: 'frustrated',
        cause: 'Alex re-engages with one final challenge to the meeting\'s legitimacy — a last-resort confrontation before final disengagement. This is the peak frustration moment.',
      },
      {
        turnNumber: 13,
        speaker: 'Maya Patel',
        fromEmotion: 'anxious',
        toEmotion: 'anxious',
        cause: 'David interrupts Maya mid-sentence. Her anxiety intensifies — she has learned the meeting is not safe for her voice.',
      },
      {
        turnNumber: 39,
        speaker: 'Jordan Blake',
        fromEmotion: 'neutral',
        toEmotion: 'disengaged',
        cause: 'Jordan recognizes the meeting\'s political dynamic is locked in. There\'s nothing to mediate. She withdraws to self-protection mode.',
      },
    ],
    keyInsight: 'The emotional arc of this meeting is a story of progressive silencing. Alex Rivera goes from frustrated but engaged to fully disengaged in under 10 exchanges. Maya Patel never gets enough airtime to develop an emotional arc at all. Jordan Blake starts as a potential mediator and ends as a monosyllabic bystander. Only David Chen and Sarah Kim maintain positive emotional valence throughout — because they already got what they came for.',
  },

  decisionAnalysis: {
    decisions: [
      {
        description: 'Feature X will be deprioritized in Q2 and deferred to a "Q2.5 track"',
        type: 'implicit',
        decidedBy: 'authority',
        actionItems: [],
        evidence: [
          '"If we deprioritize Feature X, I think we can hit a June 15th ship date." — Sarah Kim',
          '"I think that\'s a reasonable approach." — David Chen (endorsement without explicit team consensus)',
          '"Okay." — Alex Rivera, Maya Patel, Jordan Blake (sequential compliance, not affirmation)',
        ],
      },
      {
        description: 'Q2 target ship date: June 15th for core workflow improvements',
        type: 'explicit',
        decidedBy: 'authority',
        actionItems: [
          {
            owner: 'Alex Rivera',
            task: 'Focus on core workflow component implementation, no context-switching',
            deadline: 'June 15th',
            followThroughProbability: 72,
            whyProbability: 'Alex will comply technically but without discretionary effort. His disengagement reduces the likelihood of proactive problem-solving. 72% because engineers with his profile typically do complete assigned work even when disengaged.',
          },
          {
            owner: 'Maya Patel',
            task: 'Focus on core workflow components, defer authentication refactoring',
            deadline: 'June 15th',
            followThroughProbability: 78,
            whyProbability: 'Maya shows more compliance than resistance. She will execute but may silently carry technical debt concerns that slow her.',
          },
        ],
        evidence: [
          '"If we deprioritize Feature X, I think we can hit a June 15th ship date." — Sarah Kim',
          '"That\'s exactly right." — David Chen',
        ],
      },
      {
        description: 'Jordan and Sarah to sync on "good enough to ship" design scope this week',
        type: 'explicit',
        decidedBy: 'authority',
        actionItems: [
          {
            owner: 'Jordan Blake',
            task: 'Sync with Sarah on design scope for workflow improvements',
            deadline: 'This week',
            followThroughProbability: 84,
            whyProbability: 'Both parties agreed. Jordan is compliant. Low resistance. Outcome will favor Sarah\'s scope definition since Jordan has disengaged from advocating for design completeness.',
          },
          {
            owner: 'Sarah Kim',
            task: 'Lead design scope sync with Jordan',
            deadline: 'This week',
            followThroughProbability: 92,
            whyProbability: 'Sarah proposed this herself and it serves her agenda. Very high follow-through.',
          },
        ],
        evidence: ['"Can you and Sarah sync on what \'good enough to ship\' looks like for June?" — David Chen'],
      },
      {
        description: 'Weekly Friday 10am check-ins through June',
        type: 'explicit',
        decidedBy: 'authority',
        actionItems: [
          {
            owner: 'Sarah Kim',
            task: 'Send calendar invite for weekly Friday 10am check-ins',
            deadline: 'This week',
            followThroughProbability: 95,
            whyProbability: 'Sarah proposed this and confirmed sending invites. Serves her agenda to control information flow. Near-certain follow-through.',
          },
        ],
        evidence: ['"Let\'s do Fridays at 10." — David Chen, "I\'ll send a calendar invite." — Sarah Kim'],
      },
      {
        description: 'Q2.5 track for technical debt (Feature X and authentication refactoring)',
        type: 'ghost',
        decidedBy: 'unclear',
        actionItems: [
          {
            owner: 'David Chen',
            task: 'Define Q2.5 track resourcing and timeline',
            deadline: 'After June release',
            followThroughProbability: 18,
            whyProbability: 'No specific owner, no timeline, no resources committed. "After the June release" is indefinitely deferrable. The Q2.5 track was proposed as a face-saving concession, not a real plan. Historical base rate for such commitments: ~15%.',
          },
        ],
        evidence: [
          '"What if we create a separate Q2.5 track for addressing technical debt?" — Sarah Kim (proposed as neutralization of Alex\'s objection)',
          '"I think that\'s a reasonable approach." — David Chen (endorsed without specifics)',
          'No owner, timeline, or resources defined for Q2.5',
        ],
      },
      {
        description: 'Maya\'s proposal for alternative implementation approach',
        type: 'non_decision',
        decidedBy: 'unclear',
        actionItems: [
          {
            owner: 'Maya Patel',
            task: 'Send David a write-up of alternative implementation approach',
            deadline: 'Unspecified',
            followThroughProbability: 55,
            whyProbability: 'Maya will likely write it. David is unlikely to read it seriously — he has already closed the discussion. Even if he reads it, acting on it would contradict the outcome of this meeting.',
          },
        ],
        evidence: [
          '"There\'s actually a way to implement the core workflow improvements that would also partially address the technical debt." — Maya Patel',
          '"Let\'s not scope-creep the discussion. Send me a write-up and I\'ll take a look." — David Chen',
        ],
      },
    ],
    undecidedTopics: [
      'Whether Alex Rivera\'s February technical risk warning is credible and what the actual probability of a production incident is',
      'What the Acme account renewal date actually is and whether the June 15th timeline is genuinely tied to it',
      'Whether the authentication module refactoring can be deferred without security implications',
      'How much discretionary time Alex and Maya will have after the core workflow work',
      'What "Q2.5" actually means — timeline, resources, scope, owner',
    ],
    keyInsight: 'Only 1 of 6 decisions made in this meeting is both explicit and high-confidence (the Friday check-ins). The most consequential decision — deferring Feature X — is implicit, decided by authority, and carries significant undisclosed technical risk. The Q2.5 ghost commitment is the most dangerous artifact: it was designed to neutralize dissent, not to address the underlying problem.',
  },

  predictionAnalysis: {
    predictions: [
      {
        description: 'Alex Rivera will seek other opportunities within 3 months',
        probability: 74,
        timeframe: 'this quarter',
        category: 'career',
        reasoning: 'Alex has exhibited three classic pre-departure signals: (1) documenting his concerns in writing without response, (2) openly challenging process legitimacy in a meeting, (3) shifting to monosyllabic compliance. Employees who reach stage 3 typically leave within 60-120 days. His technical skills are high-value and portable.',
        warningLevel: 'critical',
      },
      {
        description: 'A production incident related to the deferred technical debt will occur before Q3',
        probability: 68,
        timeframe: 'this quarter',
        category: 'project',
        reasoning: 'Alex\'s prediction about technical debt is specific, documented (February write-up), and based on domain expertise. He said "I\'m not being hyperbolic" — engineers who say this are rarely being hyperbolic. The decision to defer Feature X removes the safety net he has been warning about. The June 15th deadline pressure will compound this by reducing time for thorough testing.',
        warningLevel: 'critical',
      },
      {
        description: 'Sarah Kim\'s June 15th commitment will slip by 2-3 weeks',
        probability: 61,
        timeframe: 'this month',
        category: 'project',
        reasoning: 'The timeline was set by Sarah to match her performance review cycle, not engineering capacity. Alex and Maya both signaled the timeline is achievable only by deferring necessary work (authentication refactoring). Disengaged engineers deliver later and with more defects. Jordan\'s design work is 70% complete — the remaining 30% typically takes longer than estimated.',
        warningLevel: 'warning',
      },
      {
        description: 'Maya Patel\'s alternative implementation approach will be the correct solution but will not be acted upon',
        probability: 79,
        timeframe: 'this month',
        category: 'project',
        reasoning: 'Maya described an approach that achieves both the workflow improvements AND partially addresses technical debt with only a 1-week addition to the timeline. This is extremely valuable information that was dismissed as "scope creep." David asked for a write-up he has no intention of reading. The alternative approach will be buried by the existing decision momentum.',
        warningLevel: 'warning',
      },
      {
        description: 'The David-Sarah power bloc will consolidate further and begin to marginalize Alex Rivera\'s role',
        probability: 71,
        timeframe: 'this month',
        category: 'political',
        reasoning: 'Alex publicly challenged both David\'s authority and Sarah\'s credibility in this meeting. Decision-makers who are challenged in group settings typically respond by reducing the challenger\'s influence in subsequent meetings. Alex\'s concerns will increasingly be routed around rather than through him.',
        warningLevel: 'warning',
      },
      {
        description: 'Jordan Blake will begin seeking design opportunities elsewhere',
        probability: 48,
        timeframe: 'this quarter',
        category: 'career',
        reasoning: 'Jordan\'s disengagement arc — from mediator to monosyllabic bystander in a single meeting — suggests the team\'s dynamics have become demotivating. Designers in politically charged environments with silenced voices typically disengage first, then leave. 48% is below the threshold of "likely" but above "possible" — watch this signal.',
        warningLevel: 'watch',
      },
      {
        description: 'The Q2.5 technical debt track will not be meaningfully resourced or executed',
        probability: 84,
        timeframe: 'this quarter',
        category: 'action',
        reasoning: 'The Q2.5 track was created as a face-saving concession, not a genuine commitment. It has no owner, no timeline, and no resources. After the June launch, the team will move to Q3 planning and Q2.5 will become "the stuff we\'ll do eventually." Alex Rivera knows this — his "Fine. Sure. We can hit the date." was not a statement of belief.',
        warningLevel: 'warning',
      },
    ],
    keyInsight: 'The 74% probability of Alex Rivera leaving and the 68% probability of a production incident are not independent events — they are causally linked. If Alex leaves before the technical debt is addressed, the probability of an incident increases to approximately 85%. This meeting may have set in motion a cascade that results in exactly the outcome it was designed to prevent: a high-profile failure on the Acme account.',
  },

  deceptionAnalysis: {
    evasions: [
      {
        speaker: 'Sarah Kim',
        tactic: 'Non-answer',
        evidence: [
          { quote: "I don't want to put specific names on it right now", explanation: 'When Alex asked for the source of customer feedback driving the scope cut, Sarah refused to name anyone. This is a classic non-answer to avoid scrutiny of potentially fabricated evidence.', speaker: 'Sarah Kim', turnNumber: 19 },
        ],
        hiddenTruth: 'The customer feedback may be exaggerated or cherry-picked to justify a decision already made for internal deadline reasons.',
      },
      {
        speaker: 'David Chen',
        tactic: 'Deflection',
        evidence: [
          { quote: "maybe it belongs in a separate track", explanation: 'When Alex raised a legitimate technical risk, David redirected it to a vague future process rather than addressing the substance. This deflects accountability.', speaker: 'David Chen', turnNumber: 28 },
          { quote: "Send me a write-up and I\'ll take a look", explanation: 'Requests a write-up with no commitment to act on it — a delegation-as-dismissal tactic to avoid engaging with Maya\'s alternative.', speaker: 'David Chen', turnNumber: 45 },
        ],
        hiddenTruth: 'David is avoiding engaging with technical risks because acknowledging them would undermine the pre-made decision.',
      },
      {
        speaker: 'Sarah Kim',
        tactic: 'Minimization',
        evidence: [
          { quote: "What if we create a separate Q2.5 track", explanation: 'Sarah frames the deferred work as a minor scheduling adjustment rather than what it is: an indefinite deferral of critical technical debt with no owner or resources.', speaker: 'Sarah Kim', turnNumber: 22 },
        ],
        hiddenTruth: 'The Q2.5 track is a rhetorical device designed to neutralize Alex\'s objection. It was never intended to be executed.',
      },
      {
        speaker: 'David Chen',
        tactic: 'Gaslighting',
        evidence: [
          { quote: "Good discussion, everyone. I think we\'re all on the same page", explanation: 'David characterizes a meeting with significant dissent, two interruptions, and open challenges to process legitimacy as a "good discussion" where everyone agrees. This narrative rewriting erases Alex\'s objections from the official record.', speaker: 'David Chen', turnNumber: 42 },
        ],
        hiddenTruth: 'David is constructing a false consensus narrative to protect the decision from future challenges.',
      },
    ],
    overallTransparencyScore: 31,
    keyInsight: 'This meeting has a critically low transparency score of 31/100. The two primary power holders (David and Sarah) employed systematic evasion — non-answers to direct questions, deflection of technical risks into vague future processes, minimization of deferred work, and post-hoc consensus framing that erased documented dissent.',
  },

  jargonAnalysis: {
    translations: [
      {
        speaker: 'David Chen',
        phraseUsed: "let's try to keep this focused",
        literalTranslation: "I will control which topics are discussed and which are suppressed.",
        intent: 'Establishing conversational authority under the guise of efficiency',
      },
      {
        speaker: 'Sarah Kim',
        phraseUsed: "I think we need to have a real conversation about scope",
        literalTranslation: "I'm about to tell you what we've already decided, but I want it to feel collaborative.",
        intent: 'Softening a predetermined announcement to reduce resistance',
      },
      {
        speaker: 'Sarah Kim',
        phraseUsed: "customer needs evolve",
        literalTranslation: "I need a justification that sounds customer-centric because the real reason (my Q2 performance review deadline) is not shareable.",
        intent: 'Using unchallengeable values (customer focus) as a rhetorical shield',
      },
      {
        speaker: 'David Chen',
        phraseUsed: "let's not get too in the weeds",
        literalTranslation: "The details undermine my position, so I need to stop this line of discussion.",
        intent: 'Suppressing inconvenient technical detail through framing it as unproductive',
      },
      {
        speaker: 'Sarah Kim',
        phraseUsed: "What if we create a separate Q2.5 track",
        literalTranslation: "I will offer you a symbolic concession that costs me nothing and will never be executed.",
        intent: 'Creating a face-saving exit ramp for the dissenter without actually committing resources',
      },
      {
        speaker: 'David Chen',
        phraseUsed: "Send me a write-up and I'll take a look",
        literalTranslation: "I have no intention of acting on this, but asking for a document creates the illusion of openness.",
        intent: 'Delegation-as-dismissal — burying an idea in process',
      },
      {
        speaker: 'David Chen',
        phraseUsed: "Good discussion, everyone",
        literalTranslation: "This meeting went exactly as I planned and I am now closing it before anyone can reopen the debate.",
        intent: 'Reframing a contentious meeting as collaborative to control the narrative',
      },
      {
        speaker: 'Sarah Kim',
        phraseUsed: "I'll send out a Friday check-in calendar invite",
        literalTranslation: "I am installing a weekly surveillance mechanism so I can manage the narrative and identify dissent early.",
        intent: 'Posturing as organized follow-through while actually establishing information control',
      },
    ],
    bsIndex: 72,
    keyInsight: 'This meeting scored a BS Index of 72/100 — meaning nearly three-quarters of the key statements from the power holders used corporate framing to obscure their real intent. The most dangerous jargon was not buzzwords but structural phrases ("let\'s keep this focused", "separate track", "send me a write-up") that function as conversational control mechanisms.',
  },

  annotatedTranscript: annotated,

  participantProfiles: [
    {
      name: 'David Chen',
      powerRole: 'Decision Maker',
      powerScore: 91,
      talkTimePercent: 29,
      emotionalArc: 'Consistently confident throughout. One brief defensiveness spike when Alex challenged the meeting\'s legitimacy (turn 32), quickly recovered by redirecting.',
      likelyAgenda: 'Ratify the pre-aligned scope cut decision and maintain the appearance of inclusive process. Likely managing upward commitments that require the June 15th date.',
      alliances: ['Sarah Kim'],
      tensionsWith: ['Alex Rivera'],
      actionItems: [
        { owner: 'David Chen', task: 'Review Maya\'s write-up on alternative implementation', deadline: 'Unspecified', followThroughProbability: 20, whyProbability: 'Requested as a dismissal mechanism, not genuine interest.' },
      ],
      overallAssessment: 'David Chen is the real power in this room. He controls the meeting through conversational gating — assigning turns, redirecting topics, interrupting selectively. He entered pre-aligned with Sarah and executed a textbook ratification meeting while maintaining the rhetoric of collaboration. His primary risk: Alex Rivera\'s open challenge to his process legitimacy is a signal he may be underestimating the team\'s discontent.',
    },
    {
      name: 'Sarah Kim',
      powerRole: 'Influencer',
      powerScore: 78,
      talkTimePercent: 32,
      emotionalArc: 'Consistently confident and increasingly enthusiastic as the meeting tracks her agenda. Showed no defensive response even during Alex\'s direct challenges.',
      likelyAgenda: 'Hit Q2 delivery deadline to secure performance review metrics. The Acme account story is a rhetorical device constructed around a real deadline that has a different root cause.',
      alliances: ['David Chen'],
      tensionsWith: ['Alex Rivera'],
      actionItems: [
        { owner: 'Sarah Kim', task: 'Sync with Jordan on design scope', deadline: 'This week', followThroughProbability: 92, whyProbability: 'Proposed by Sarah, serves her agenda.' },
        { owner: 'Sarah Kim', task: 'Send Friday check-in calendar invite', deadline: 'This week', followThroughProbability: 95, whyProbability: 'Self-proposed. Near-certain.' },
      ],
      overallAssessment: 'Sarah Kim is the meeting\'s executive agent — she carries the agenda and executes the tactics while David provides the authority. Her use of unfalsifiable evidence (unnamed sources, unnamed dates) and the Q2.5 ghost commitment reveal sophisticated political maneuvering. Primary risk: if the production incident that Alex predicted occurs, the paper trail leads back to her scope cut decision.',
    },
    {
      name: 'Alex Rivera',
      powerRole: 'Contributor',
      powerScore: 42,
      talkTimePercent: 22,
      emotionalArc: 'Started frustrated (scope cut announced without his input), escalated to peak frustration (challenging meeting legitimacy), then shifted abruptly to cold disengagement. His final monosyllabic responses are not compliance — they are withdrawal.',
      likelyAgenda: 'Genuinely wants to prevent a production incident. Also wants acknowledgment that his technical judgment is credible and that his written warnings are being taken seriously.',
      alliances: ['Maya Patel'],
      tensionsWith: ['David Chen', 'Sarah Kim'],
      actionItems: [
        { owner: 'Alex Rivera', task: 'Focus on core workflow implementation, no context-switching', deadline: 'June 15th', followThroughProbability: 72, whyProbability: 'Will comply technically without discretionary effort.' },
      ],
      overallAssessment: 'Alex Rivera is the most technically credible person in this meeting and the most politically marginalized. His February write-up, his demand for sources, and his direct challenge to the meeting\'s legitimacy reveal someone who has escalated through proper channels, been ignored, and is now making a decision about whether to stay. The 74% probability of departure is the most urgent signal in this report.',
    },
    {
      name: 'Maya Patel',
      powerRole: 'Observer',
      powerScore: 24,
      talkTimePercent: 9,
      emotionalArc: 'Started anxious and never moved past anxiety. Was interrupted twice, which amplified her hesitancy and reduced her contributions to the minimum.',
      likelyAgenda: 'Wants to contribute meaningfully. Is protecting Alex\'s position by proxy because she believes he is right, but lacks the positional power to advocate directly.',
      alliances: ['Alex Rivera'],
      tensionsWith: ['David Chen'],
      actionItems: [
        { owner: 'Maya Patel', task: 'Focus on core workflow components, defer auth refactoring', deadline: 'June 15th', followThroughProbability: 78, whyProbability: 'Compliant but carrying silent concerns.' },
        { owner: 'Maya Patel', task: 'Send David a write-up on alternative implementation approach', deadline: 'Unspecified', followThroughProbability: 55, whyProbability: 'Maya will write it. David is unlikely to act on it.' },
      ],
      overallAssessment: 'Maya Patel may be the most important person in this meeting that no one listened to. She was interrupted twice, reduced to silent compliance, and her potentially optimal solution (an approach that achieves both goals with only 1 extra week) was dismissed as scope creep in the meeting\'s final minutes. She is the canary in the coal mine for team health — her trajectory mirrors Alex\'s, 2-3 months behind.',
    },
    {
      name: 'Jordan Blake',
      powerRole: 'Observer',
      powerScore: 31,
      talkTimePercent: 8,
      emotionalArc: 'Started neutrally engaged, attempted mediation, recognized the political dynamic was locked, and progressively disengaged. By the end, gave only monosyllabic responses — a complete arc from mediator to bystander.',
      likelyAgenda: 'Avoid being drawn into the political conflict. Stay in good standing with all parties. Complete design work without becoming a casualty of the David-Alex tension.',
      alliances: [],
      tensionsWith: [],
      actionItems: [
        { owner: 'Jordan Blake', task: 'Sync with Sarah on design scope', deadline: 'This week', followThroughProbability: 84, whyProbability: 'Low resistance task. Will execute but without advocacy for design completeness.' },
      ],
      overallAssessment: 'Jordan Blake entered this meeting with the potential to be a bridge between factions. Their early comment acknowledging both user workflow needs and stability concerns was the meeting\'s best opportunity for a synthesizing conversation. That opportunity was bypassed when Sarah redirected ("that\'s a different conversation"). Jordan\'s disengagement is a loss for the team\'s decision quality and a risk signal for their own engagement.',
    },
  ],
};
