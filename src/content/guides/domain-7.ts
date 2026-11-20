import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 7,
  overview:
    "Security operations is the discipline of keeping a live service trustworthy on an ordinary Tuesday and on the worst day of the year. The work is clocks, owners, and decisions that were written down before anyone was tired. A control that cannot be executed at 2 AM is a paragraph, not an operation.\n\nPeople come first, then the service, then the record of what happened. You prepare contacts and access, identify that something is wrong, contain damage before the story is perfect, remove the cause, restore within the window the business named, and write down what must change. The exam items in this domain are usually asking who decides, what must be recorded, and which number the business actually set.",
  sections: [
    {
      id: "d7-s01",
      title: "Operations meets the clock",
      paragraphs: [
        "Operations is where security either meets a clock or admits it was only a policy. Capacity, egress, on-call coverage, and a spokesperson are not side topics. They are how a service stays up and how people stay alive while it is repaired. A dashboard no one owns is not monitoring. A lock that traps staff in a smoky room is not protection.",
        "The business sets the two recovery numbers, and operations has to design to them rather than to a favorite product. RPO is the data-loss window. RTO is the time allowed to resume. A hot site is fast and expensive, a warm site is partial, and a cold site is cheap and slow. The right site is the one that meets the RTO at a cost the business accepts, not the fastest site on a slide.",
      ],
      bullets: [
        "Life safety and fire egress outrank a lock, a log, or a camera.",
        "Name who may speak publicly before an incident, and route everyone else to that person.",
        "Capacity monitoring is an availability control, not an optional chart.",
        "RPO is lost data. RTO is lost time. The business sets both.",
        "Hot, warm, and cold sites are cost and speed choices. Match them to the RTO.",
      ],
      terminal: {
        title: "Clock check",
        lines: [
          "People out before property",
          "Spokesperson is named in the plan",
          "Capacity thresholds have an owner",
          "RPO is the data-loss window",
          "RTO is the time to restore",
          "Site choice meets RTO at an accepted cost",
        ],
      },
      examAngle:
        "When two duties conflict, pick the one that saves people or meets the number the business already set. A faster or cheaper option is wrong when it misses that number or traps occupants.",
    },
    {
      id: "d7-s02",
      title: "Incidents",
      paragraphs: [
        "An incident is a managed cycle, not a heroic hour. Prepare contacts, access, and a plan people have seen. Identify that events form an incident rather than a single noisy alert. Contain to stop spread, even when the root cause is still a hypothesis. Eradicate the cause, recover the service, and learn so the same path is harder next time. Skipping learn is why the outage returns with a new ticket number.",
        "Containment may precede a perfect diagnosis. Isolating a host, a segment, or an account is often the correct next move while analysis continues. What you do not do is wipe a system first when evidence may be needed, and you do not freelance a covert contact with an adversary because it feels decisive. The plan names who can escalate, who can take a service down, and who is allowed to speak. Security follows that plan.",
      ],
      bullets: [
        "Order: prepare, identify, contain, eradicate, recover, learn.",
        "A stale plan with dead phone bridges is a preparation failure.",
        "Containment is allowed before root cause is certain.",
        "Do not wipe first if the disk may be evidence.",
        "Do not negotiate, sting, or speak outside the plan.",
      ],
      terminal: {
        title: "Incident order",
        lines: [
          "Prepare before the page arrives",
          "Identify and open the case",
          "Contain without a perfect story",
          "Eradicate the cause, then recover",
          "Learn or you will repeat it",
          "No freelance sting or side deal",
        ],
      },
      examAngle:
        "If the stem says the cause is unknown but damage is spreading, contain. If the stem offers a wipe, a secret chat, or a spokesperson who was never named, those answers skip the plan.",
    },
    {
      id: "d7-s03",
      title: "Evidence and who investigates",
      paragraphs: [
        "Not every incident becomes a formal evidence matter, but some will, and the choice is not the analyst's private preference. Impact, regulation, and whether a person or an outside party is involved decide how careful the handling must be. When a person is the subject, HR and legal join before interviews, covert steps, or employment action. Security preserves what those owners need and carries out the access changes they authorize. Security does not write the reprimand.",
        "Chain of custody is a record of possession and protection, not a theory of who is guilty. Each handoff states who received the item, when, and how it was kept from being changed. If a reviewer works from a copy, a hash of that copy shows it stayed intact between the people who handled it. None of that requires a dramatic tool. It requires the log to be continuous. A gap in the log is the problem a later reader will not be able to explain away.",
      ],
      bullets: [
        "Who decides preservation depends on impact and on whether legal or HR needs the material.",
        "Follow the plan. Do not improvise a covert investigation.",
        "Cases about a person go through HR and legal.",
        "Custody records who held the item, when, and how it was protected from change.",
        "A hash supports the integrity of a copy. It does not replace the custody log.",
      ],
      terminal: {
        title: "Custody line",
        lines: [
          "Person involved: HR and legal",
          "No covert sting by security",
          "No wipe before the preservation call",
          "Handoff names who, when, and protection",
          "Hash checks the copy, not guilt",
          "A broken log is the finding",
        ],
      },
      examAngle:
        "The question is usually who owns the next decision, not how to collect a disk. Choose the path that keeps the item unchanged and puts people-cases with HR and legal.",
    },
    {
      id: "d7-s04",
      title: "Change, patch, and the queue",
      paragraphs: [
        "Change management is a sequence with a memory. Someone requests the change, someone assesses impact and a back-out, someone with authority approves it, someone implements it, someone verifies the result, and the back-out is real if verification fails. An emergency change compresses the timing. It does not delete the record, and it does not skip the review after the fact. A healthy system on Monday is not proof that Saturday's edit was invisible.",
        "Patch and vulnerability queues work the same way: an owner and a due date, or the item is not really being managed. A scanner can open the item. It cannot accept the risk. If the business delays a fix, the delay is an explicit risk acceptance, and a compensating control should be added when one is practical. Closing the row because a vendor patch is late hides the exposure. Taking every delayed system offline without a decision is the opposite error. Both skip the owner.",
      ],
      bullets: [
        "Request, assess, approve, implement, verify, back out.",
        "Emergency changes are recorded and reviewed after the fact.",
        "Use the written back-out when verification fails. Do not invent a bigger change.",
        "Every vulnerability item has an owner and a due date.",
        "A delay needs explicit risk acceptance and, when practical, a compensating control.",
      ],
      terminal: {
        title: "Queue rules",
        lines: [
          "No change without a record",
          "Verify, or back out",
          "Emergency still gets a later review",
          "Finding owner is not the scanner",
          "Due date stays visible",
          "Acceptance is written, not implied",
        ],
      },
      examAngle:
        "Reject answers that hide a change because it worked, or that close a vulnerability because the patch is not ready. The record and the named owner are the control.",
    },
    {
      id: "d7-s05",
      title: "Logs and monitoring",
      paragraphs: [
        "Logs are useful when someone is accountable for what they mean. A SIEM correlates related events so an analyst sees a case instead of a hundred lines. Correlation is not a person. The alert queue still needs an owner, a working time, and a path to escalate what the rules cannot close. Giving every employee the console, or turning the dashboard off until every source is perfect, does not create that owner.",
        "Monitoring is also how you protect availability before there is an attacker to blame. Repeating slowdowns at a known peak are a capacity problem until evidence says otherwise. Thresholds on CPU, connections, and the user-visible outcome let operations add capacity or shed load on purpose. Capacity monitoring is an availability control. Treating every timeout as an intrusion sends the team to the wrong playbook and leaves next Friday unchanged.",
      ],
      bullets: [
        "A SIEM groups related logs. It does not staff the queue.",
        "Name an owner and an escalation path for alerts.",
        "Tune rules to reduce noise, but do not wait for perfect sources before anyone is assigned.",
        "Watch capacity, not only security alarms.",
        "A repeating peak without an attack indicator is an availability response, not a mystery intruder.",
      ],
      terminal: {
        title: "Who watches",
        lines: [
          "Correlate, then assign",
          "Queue owner is a person",
          "Escalation path is written",
          "Capacity has thresholds",
          "Timeouts are not automatically attacks",
          "Silence is not a control",
        ],
      },
      examAngle:
        "If the tool is impressive and the queue is growing, the missing control is ownership. If the pattern matches load, do not pick an intrusion answer just because the domain is security.",
    },
    {
      id: "d7-s06",
      title: "Recovery you have tested",
      paragraphs: [
        "A backup you have never restored is a hope with a green job log. A finished write does not prove payroll can be rebuilt or that the copy survives the event that took production. Keep more than one copy, and keep one offline or immutable so an attacker who encrypts online systems does not get every copy. A second folder on the same server is not that copy. A distant city is not that copy if the same administrative credential can change both.",
        "Testing is specific. A tabletop exercises decisions: who declares, who calls, in what order. It can finish in less time than the RTO and still prove nothing about the RTO, because no service was restored. A failover test, or an equivalent live run, shows the other site actually starts and does the work. Do not rewrite the RTO to match how long a meeting lasted. Do not treat signed minutes as a substitute for systems that came up.",
      ],
      bullets: [
        "More than one copy, with one offline or immutable.",
        "A tested restore beats a year of successful job logs.",
        "Same credentials reaching every copy means you have one failure domain.",
        "A tabletop practices decisions and does not prove the RTO.",
        "A failover test shows the alternate site actually runs.",
        "The business sets RPO and RTO. An exercise does not quietly change them.",
      ],
      terminal: {
        title: "Restore facts",
        lines: [
          "Job success is not a restore",
          "One copy must be out of reach",
          "Distance is not immutability",
          "Tabletop means decisions only",
          "Failover means the other site runs",
          "RPO and RTO stay business numbers",
        ],
      },
      examAngle:
        "If nobody has restored, or the offline copy is still writable online, the resilience claim is false. A tabletop never, by itself, meets an RTO.",
    },
  ],
};

export default guide;
