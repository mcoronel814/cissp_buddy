import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 6,
  overview:
    "Testing language gets sloppy under deadline pressure, and sloppy language produces sloppy assurance. A scan, a penetration test, and an audit do not answer the same question. A clean result answers only the question that was actually asked, for the systems that were actually in scope, on the day they were looked at.\n\nManagers do not collect findings as trophies. They validate what matters, track it, and either fix it or accept it in the open with the right owner and an end date. Metrics can flatter a program that is missing its real risk. Evidence from a vendor is an input to your decision, not a substitute for it.",
  sections: [
    {
      id: "three-words-that-are-not-synonyms",
      title: "Three words that are not synonyms",
      paragraphs: [
        "A vulnerability scan is an automated search for known weaknesses. It compares what it can see with signatures or known-bad conditions and reports matches. It is not a person pursuing a goal, and a clean scan is not proof that you are secure. Unknown issues, logic the scanner cannot see, and systems left out of scope are all still possible.",
        "A penetration test is an authorized attempt to meet a stated goal under rules of engagement. It shows what a scoped effort could achieve. It is not a full inventory of risk. An audit checks practice against a stated criterion and is done with independence from the people who operate the control. An assessment can be broader and advisory. The control owner reviewing their own shop may be assessing it. They are not auditing it.",
      ],
      bullets: [
        "A vulnerability scan finds known weaknesses automatically.",
        "A clean scan means those checks found nothing, not that risk is gone.",
        "A penetration test pursues a goal inside rules of engagement.",
        "A penetration test does not list every risk you have.",
        "An audit tests against a stated criterion and needs independence.",
        "An assessment can advise. It is not automatically an audit.",
      ],
      terminal: {
        title: "Name the work",
        lines: [
          "Signatures on known issues: scan",
          "Empty scan: not a clean bill",
          "Goal plus rules: penetration test",
          "Three findings: not the risk register",
          "Criterion and independence: audit",
          "Advice from the operators: assessment",
        ],
      },
      examAngle:
        "When a stem uses scan, test, and audit as synonyms, split them. Ask what question was authorized, who is independent, and whether a quiet report only means the checks stayed quiet.",
    },
    {
      id: "what-a-test-can-prove",
      title: "What a test can prove",
      paragraphs: [
        "A test proves something narrow. A vulnerability scan can show that known weaknesses it is built to see were present or not detected on the targets it reached. It cannot prove the absence of every weakness. A penetration test can show that a goal was or was not met under the agreed rules, time, and scope. Failure to meet the goal is not a certificate that the goal is impossible.",
        "Code review and runtime testing see different defects. Reading the source can show a missing check, a dangerous pattern, or a path the running demo never takes. Exercising the built system can show configuration, integration, and behavior that the source alone does not reveal. Neither one proves the other finished the job. Say what each result supports. Do not stretch a scoped pass into a claim that the organization is secure.",
      ],
      bullets: [
        "State the scope, the method, and the question before you quote the result.",
        "A scan supports a statement about known checks, not about all risk.",
        "A penetration test supports a statement about its goal and its rules.",
        "Not achieving the goal is not proof the goal cannot be achieved another way.",
        "Source review can see defects a short runtime exercise never reaches.",
        "Runtime testing can see build and configuration defects the source reading misses.",
      ],
      terminal: {
        title: "What the report may say",
        lines: [
          "In-scope hosts, known checks: that is the scan",
          "Goal met or not, under the rules: that is the test",
          "Out of scope: the report is silent",
          "Source: a missing check on a path",
          "Runtime: a bad setting on the live build",
          "Neither line means all-clear",
        ],
      },
      examAngle:
        "Match the claim to the method. If leadership wants a sentence the test cannot support, narrow the sentence instead of repeating the test until it merely sounds true.",
    },
    {
      id: "what-a-manager-does-with-a-finding",
      title: "What a manager does with a finding",
      paragraphs: [
        "A critical finding is not finished when someone is upset about it, and it is not finished when someone hopes the scanner was wrong. Validate it. Reproduce the condition enough to know it is real, then keep it tracked. Validation is not erasure. A confirmed issue that vanishes from the queue before launch has been buried, which is worse than an open ticket with an honest date.",
        "Fixing is one disposition. Accepting the risk is another, and it is a decision, not a mood. The right owner has to accept it, someone who actually carries that risk, and the acceptance needs an expiry so it comes back for a new decision. An analyst, a tester, or a meeting that forgets to write the name down cannot accept enterprise risk. Silent closure is not acceptance.",
      ],
      bullets: [
        "Validate a critical finding before you treat it as fact or as noise.",
        "A validated finding stays on the record until it is fixed or formally accepted.",
        "Do not close an item because the timing is inconvenient.",
        "Risk acceptance names the owner who can carry the risk.",
        "Acceptance expires. Forever is not a decision you can revisit.",
        "Burying a finding is not the same control as accepting it.",
      ],
      terminal: {
        title: "Disposition",
        lines: [
          "Validate: is the condition real",
          "Track: it stays visible",
          "Fix: owner, date, retest",
          "Accept: the right risk owner",
          "Expiry: the decision comes back",
          "No name and no date: not accepted",
          "Deleted before launch: buried",
        ],
      },
      examAngle:
        "Keep the finding visible, because acceptance without the proper owner or an end date is not a completed treatment. Closing the ticket to protect a milestone is the trap.",
    },
    {
      id: "false-results-and-sampling",
      title: "False results and sampling",
      paragraphs: [
        "A false positive is an alert with no real issue behind it. A false negative is a real issue with no alert. Both are expensive in different ways. Noise trains people to ignore the queue. Silence trains people to trust a queue that missed the problem. Tuning moves weight from one error toward the other. A manager who demands zero noise is also choosing a greater chance of silence, and that choice should be conscious.",
        "Sampling fails in the same quiet way. Assurance comes from looking at the population that could actually be wrong, including the messy legacy system everyone hopes you will skip. A sample that avoids the awkward system can be tidy and still be meaningless. Log review has a twin limit. It can only examine events that were logged, and it can only order them if the clocks agree. A review of empty or unsynchronized logs does not clear an incident.",
      ],
      bullets: [
        "False positive: the tool cried wolf. There is no matching issue.",
        "False negative: the issue is real and the tool stayed quiet.",
        "Tuning trades one of those errors against the other. It does not delete both.",
        "A sample that skips the messy system is not assurance about that system.",
        "Choose samples from the population you intend to speak about.",
        "Log review requires useful events on the record and synchronized clocks.",
      ],
      terminal: {
        title: "Quiet is not clean",
        lines: [
          "Alert, no issue: false positive",
          "Issue, no alert: false negative",
          "Less noise: ask what you may miss",
          "Sample the ugly billing host too",
          "Pretty sample: weak assurance",
          "No event logged: nothing to review",
          "Clocks disagree: the story is scrambled",
        ],
      },
      examAngle:
        "If a stem celebrates a silent queue or a sample of only the new systems, challenge it. Silence can be a false negative, and a polite sample does not speak for the system that was left out.",
    },
    {
      id: "metrics",
      title: "Metrics",
      paragraphs: [
        "A key performance indicator says whether a process is performing. Patch jobs finished on time, reviews completed this quarter, or accounts disabled within the leaver window are performance questions. A key risk indicator says whether the risk is moving. Open critical exposures, repeated control failures, or a rising backlog of unresolved high-impact items are risk questions. A green performance chart can sit beside a red risk and both can be true.",
        "Counts that ignore severity flatter the program. A remediation rate that treats a wording fix the same as an exposed administrative path will climb while the dangerous item sits. Report progress by severity and say what is still open. A metric that cannot change a decision is decoration. Ask which action would differ if the number moved, and drop the rest from the board pack.",
      ],
      bullets: [
        "KPI: is the process performing against its target.",
        "KRI: is the risk moving, getting worse, or staying high.",
        "A green KPI does not cancel a red KRI.",
        "Remediation percentage that ignores severity is a vanity metric.",
        "Keep critical items visible even when the low-severity count looks excellent.",
        "Prefer a metric that would change a decision over a metric that only decorates.",
      ],
      terminal: {
        title: "Board pack",
        lines: [
          "Leaver accounts closed on time: KPI",
          "Critical exposures still open: KRI",
          "Both can be true in the same month",
          "95 percent closed, all of them low: vanity",
          "One critical, day 40: say that",
          "If the number cannot change a decision, drop it",
        ],
      },
      examAngle:
        "Do not pick the cheerful percentage when the stem also contains an untouched high-severity item. Separate process performance from risk movement, and refuse a remediation rate that counts every ticket as equal.",
    },
    {
      id: "other-peoples-evidence",
      title: "Other people's evidence",
      paragraphs: [
        "A SOC 2 report is evidence about a service organization's controls. It can inform a vendor decision. It is not a waiver of your own risk, and it does not describe how you configured, connected, or over-privileged the service after it arrived. Read it as input. Decide what residual risk remains in your use of the provider. Do not file the report as if the decision were already made.",
        "Third-party tests need boundaries set by management before the work starts. Scope says what may be touched and what is off limits. Data-handling rules say what the tester may collect, keep, and must destroy. An emergency stop says who can halt the work when a production system stumbles. The tester does not widen scope because a path looks interesting. Management owns the scope. A result outside that scope is a governance problem before it is a finding.",
      ],
      bullets: [
        "A SOC 2 report describes the provider's controls, not your deployment.",
        "Use it as input to a vendor decision, then own the residual risk.",
        "Do not treat the report as permission to skip your own review.",
        "Management sets test scope. Testers do not expand it on the fly.",
        "Agree data-handling rules before any evidence is collected.",
        "Agree an emergency stop for when the test harms availability.",
      ],
      terminal: {
        title: "Evidence with a boundary",
        lines: [
          "SOC 2: their controls, not your waiver",
          "Your configuration is still your risk",
          "Input to the vendor decision",
          "Scope written before the test",
          "Data rules: collect, keep, destroy",
          "Emergency stop: who can halt",
          "Interesting target outside scope: stop and ask",
        ],
      },
      examAngle:
        "A vendor report does not answer your risk question by itself. A third-party test without scope, data rules, and a stop condition is not a mature engagement, even if the testers are skilled.",
    },
  ],
};

export default guide;
