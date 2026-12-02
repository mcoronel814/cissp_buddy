import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 1,
  overview:
    "This domain is where a security manager is graded on decisions, not on tool names. The questions ask who is allowed to set a rule, who is allowed to live with a risk, and which document or control actually matches the outcome the stem described.\n\nRead every stem for the decision that is still open. A control that solves a different problem, a contract that only moves money, and a chat message from someone who wants a date are the usual traps. The math, when it shows up, is small and exact.",
  sections: [
    {
      id: "what-the-domain-asks",
      title: "What the domain is asking",
      paragraphs: [
        "Security and risk management is the set of choices that point the rest of the program. Governance says what the organization will require. Risk work says what it will live with, what it will change, and what it will pay someone else to share. People, duties, and continuity numbers are part of the same conversation because they are how those choices survive contact with a real week. A statute you cannot waive, and a supplier who can stop a service you still own, belong in that conversation too.",
        "A stem usually offers several responsible-sounding actions. The best one is the action that matches the decision still in front of you. If the risk is already above what the organization will accept, more monitoring is not a waiver. If the question is who may sign, a careful analysis from the wrong person is still the wrong signature.",
      ],
      bullets: [
        "Find the decision the stem has not made yet.",
        "Match the control to the outcome: stop, notice, fix, or substitute.",
        "Name the role that is allowed to decide, not the role that is nearest the keyboard.",
        "Treat a vendor, an insurer, and an auditor as inputs. They do not own the business consequence.",
        "When numbers appear, compute them. Do not compare a price to the wrong figure.",
      ],
      terminal: {
        title: "first read of a stem",
        lines: [
          "What must be true?",
          "Who is allowed to say yes?",
          "What is already above appetite?",
          "Which treatment is actually on offer?",
          "What remains after that treatment?",
        ],
      },
      examAngle:
        "If two answers both sound careful, pick the one that closes the decision the stem asked about. Extra process that answers a different question is the distractor.",
    },
    {
      id: "governance-documents",
      title: "Governance documents",
      paragraphs: [
        "A policy is the mandatory statement of intent. It says what the organization requires and why, in language a board can stand behind. A standard is also mandatory, and it is more specific: this control, this setting, this approved method. A procedure is the ordered steps a person follows to carry out one task. A guideline recommends. People may depart from it without violating a requirement.",
        "A baseline is a snapshot of the minimum configuration you expect at a point in time. It is how a standard becomes something you can check. Teams get into trouble when a local how-to is treated as the company's intent, or when a guideline is enforced as if it were a policy. The document type tells you whether someone is allowed to do otherwise.",
      ],
      bullets: [
        "Policy: what and why. Mandatory.",
        "Standard: the required method. Mandatory.",
        "Procedure: the steps. Mandatory for that task.",
        "Guideline: a recommendation. Departure is allowed.",
        "Baseline: the minimum you will measure against.",
      ],
      terminal: {
        title: "document stack",
        lines: [
          "policy     intent, mandatory",
          "standard   required control or method",
          "procedure  steps for one task",
          "guideline  recommended, optional",
          "baseline   minimum config, point in time",
        ],
      },
      examAngle:
        "When a stem asks which document fits, bind the answer to whether the rule is mandatory and how specific it is. A suggestion is not a policy with a softer title.",
    },
    {
      id: "risk-in-numbers",
      title: "Risk in numbers and in words",
      paragraphs: [
        "A threat is something that can cause harm. A vulnerability is a weakness it can use. Risk is the combination that matters to the organization: how likely, and how bad. You can describe that with a scale or with money. Qualitative analysis uses agreed levels when you do not have reliable loss figures. Quantitative analysis uses money. Inventing dollars so a register looks numeric is still qualitative work, and it hides the uncertainty.",
        "The two formulas are small. Single loss expectancy is asset value times the exposure factor, the fraction you expect to lose if the event happens once. Annualized loss expectancy is that single loss times how many times a year you expect the event. Compare a control's yearly cost to the annualized loss it removes, not to the sticker price of the asset.",
      ],
      bullets: [
        "SLE = asset value x exposure factor.",
        "ALE = SLE x annualized rate of occurrence.",
        "Exposure factor is a fraction. Forty percent is 0.40, not 40.",
        "Qualitative ranks are honest when the dollars are not.",
        "Do not reprint a rank later as if it were an ALE.",
      ],
      terminal: {
        title: "worked figure",
        lines: [
          "asset 80000, exposure 0.50 -> SLE 40000",
          "once per 10 years -> ARO 0.1",
          "ALE = 40000 x 0.1 = 4000",
          "a 6000 control costs more than the ALE",
          "full asset value is the wrong comparison",
        ],
      },
      examAngle:
        "If the stem gives a value, a fraction, and a frequency, compute SLE before ALE. The wrong answers usually skip the fraction or compare the control to the whole asset.",
    },
    {
      id: "treating-risk",
      title: "Treating risk",
      paragraphs: [
        "Avoidance stops the activity that creates the risk. You do not collect the identifier you cannot protect. Mitigation reduces likelihood or impact while the activity continues. Transfer moves a defined slice of the impact to another party, usually by contract. Insurance is a form of transfer for some financial loss. Acceptance means an authorized owner keeps the residual on purpose.",
        "Residual risk is what remains after you treat. It is not zero because a control exists, and it is not zero because a premium was paid. Appetite is the level the organization wants as a steady state. Tolerance is what it will bear for a bounded exception. An exception above appetite needs the owner who is allowed to take the business consequence, a record, and an end date. A technician's chat message is not that record.",
      ],
      bullets: [
        "Avoid: do not do the thing.",
        "Mitigate: do the thing, with less likelihood or impact.",
        "Transfer: do the thing, and move a defined share.",
        "Accept: keep the residual, explicitly.",
        "A compensating control substitutes when the preferred one cannot be used yet.",
        "Insurance does not sign the exception for you.",
      ],
      terminal: {
        title: "treatment check",
        lines: [
          "stop the activity?        avoid",
          "shrink it and continue?   mitigate",
          "contract a defined share? transfer",
          "keep it, on the record?   accept",
          "what is left?             residual",
          "above appetite?           owner + expiry",
        ],
      },
      examAngle:
        "Pick the treatment that matches the verb in the stem. A contract is not avoidance, and a premium is not acceptance of the operational risk.",
    },
    {
      id: "people-duty-care",
      title: "People, duty, and care",
      paragraphs: [
        "Due care is doing what a reasonable organization would do: the policy, the control, the training, the response path. Due diligence is checking over time that those things are real and still fit. A program that was approved and never reviewed has care without diligence. Least privilege starts access from the job, not from a copy of someone else's admin bundle. Separation of duties splits a sensitive process so one person cannot finish it alone.",
        "Job rotation and mandatory vacation exist so a second person actually does the work and hidden activity has a chance to show. A for-cause termination ends access the same day, including sessions, tokens, and shared secrets the person knew. Awareness is a repeated, broad reminder. Training is practice of a specific role's task. One lunch does not close a payment-fraud problem. Professionally, you do not bury a finding that leaves other people exposed because a renewal would be easier.",
      ],
      bullets: [
        "Due care: reasonable action. Due diligence: verify it keeps working.",
        "Least privilege: the job's access, not the neighboring team's.",
        "Separation of duties: two parts, two people, one process.",
        "Mandatory vacation: a real absence with real coverage.",
        "Termination for cause: access ends before the person reaches the door.",
        "Awareness is repeated. Training is role-specific.",
      ],
      terminal: {
        title: "people controls",
        lines: [
          "one person, whole payment path -> split duties",
          "never absent, no coverage     -> require vacation",
          "copied admin on day one       -> least privilege",
          "exit at 16:00                 -> remove access now",
          "one lunch, then silence       -> awareness will fade",
        ],
      },
      examAngle:
        "Name the people-control that matches the failure. A stronger password does not split a process, and a poster does not remove a terminated administrator.",
    },
    {
      id: "continuity-targets",
      title: "Continuity targets management sets",
      paragraphs: [
        "The business sets how long it can be down and how much data it can recreate. Maximum tolerable downtime is the outside limit on the outage. The recovery time objective is how quickly you intend to be back, and it has to fit inside that limit. The recovery point objective is the data-loss window, also measured in time: how many hours of work you can afford to redo.",
        "A recovery site that takes five days does not meet a 72-hour downtime limit, no matter how official the plan looks. A nightly backup does not meet a four-hour data-loss limit, because you can lose close to a day. Management owns these numbers. Operations later chooses hot, warm, or cold designs to hit them. In this domain, the question is whether the target itself is the right one and whether a proposal actually meets it.",
      ],
      bullets: [
        "MTD: longest outage the business can survive.",
        "RTO: time to restore. It must fit inside MTD.",
        "RPO: how much data, in time, you can lose.",
        "Backup frequency has to be finer than the RPO.",
        "A plan that misses the number is not a met target.",
      ],
      terminal: {
        title: "target fit",
        lines: [
          "MTD 72h, site ready in 5d  -> RTO miss",
          "RPO 4h, backup nightly     -> RPO miss",
          "RPO is data lost, not downtime",
          "RTO is downtime, not data lost",
          "the business sets both numbers",
        ],
      },
      examAngle:
        "Do not swap RPO and RTO. Data-loss window and time-to-restore are different failures, and a stem will often break exactly one of them.",
    },
    {
      id: "compliance-and-suppliers",
      title: "Laws, compliance, and suppliers",
      paragraphs: [
        "A regulation or a contract clause can force a floor: keep this, do not keep that, report this, let people see that. Meeting the floor is compliance. It is evidence about a stated duty. It is not a risk acceptance, and it is not proof that the residual sits inside appetite. A checklist can be complete while a collection the company has no purpose for is still above the line the committee drew. Some duties cannot be signed away. If the law says a recording is gone at 90 days, a vice president's acceptance memo does not create a private exception to the statute.",
        "Suppliers belong in the same picture because their failure becomes your customers' outage or your data incident. The contract, the questionnaire, and the insurance certificate are inputs. They do not move ownership of the outcome. A fourth party your supplier depends on can stop the service even when that name is missing from the inventory. A sales questionnaire from last year is a claim to weigh, not a test you watched. The owner still decides whether the residual, including the supplier's, is one the business may keep.",
      ],
      bullets: [
        "Compliance is evidence that a stated duty was met. It does not close a risk entry.",
        "A passed checklist can sit next to a collection that is still above appetite.",
        "Acceptance cannot waive a duty the law does not let you keep.",
        "A regulation is a floor. An internal standard may be stricter.",
        "When the supplier is down, you still own the customer outcome.",
        "A questionnaire is a claim. A fourth party can still be the outage.",
      ],
      terminal: {
        title: "floor and ownership",
        lines: [
          "checklist done, appetite exceeded -> risk still open",
          "statute forbids keeping it       -> acceptance cannot waive",
          "regulation silent                -> internal standard can bind",
          "supplier down                    -> your customer outcome",
          "fourth party unnamed             -> still in the picture",
          "last year's questionnaire        -> a claim, not proof",
        ],
      },
      examAngle:
        "If the stem treats a clean audit, a contract, or a supplier certificate as the end of the decision, it has swapped evidence for ownership. Keep the residual with the party who faces the customer.",
    },
  ],
};

export default guide;
