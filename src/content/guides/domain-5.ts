import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 5,
  overview:
    "Identity work fails when a team treats a login as if it were permission. A person claims a name, proves it with a factor, and only then should a separate decision say what that person may do. None of those steps records responsibility unless the identity is unique and the action is logged.\n\nThis domain is about those decisions in a workplace, not about product features. Owners grant access under one model, labels constrain it under another, and roles, attributes, or rules express it in still others. People join, change jobs, and leave. Each change is an access event. Shared secrets and endless sessions undo the record you thought you had.",
  sections: [
    {
      id: "identity-is-not-access",
      title: "Identity is not access",
      paragraphs: [
        "A name on a badge is a claim, not a proof and not a permission. Identification is that claim: this person says they are Rowan in payroll. Authentication is the proof that the claim is true, using a factor the real Rowan can present. Until that proof succeeds, the organization is still talking to an unverified name.",
        "Authorization starts only after the organization knows who it is dealing with. It answers a different question: what may this proven identity do. Accountability is not automatic either. It needs a unique identity so an action can be tied to one person, and a log that records the action. A shared login can be authenticated and still leave nobody to hold responsible.",
      ],
      bullets: [
        "Identification claims an identity. It does not prove the claim.",
        "Authentication proves the claim with evidence from a factor.",
        "Authorization decides what the proven identity is allowed to do.",
        "Accountability needs both a unique identity and a record of the action.",
        "A successful login is not approval to open every system behind it.",
        "Shared accounts break the link between an action and a person.",
      ],
      terminal: {
        title: "At the clinic door",
        lines: [
          "Badge name: claim only",
          "Password: proof of that claim",
          "Chart list: still an allow-or-deny",
          "Shared kiosk login: no one to hold",
          "Unique id plus a log: accountability",
          "Login success is not chart access",
        ],
      },
      examAngle:
        "If a stem mixes a badge, a password, and a file share, separate the claim, the proof, and the permission. Do not treat a login as the authorization decision.",
    },
    {
      id: "factors",
      title: "Factors",
      paragraphs: [
        "A factor is a category of evidence, not a second copy of the same evidence. Something you know includes passwords and PINs. Something you have includes a token or a device in the person's possession. Something you are includes a biometric characteristic. Presenting two items from one category, such as two passwords, repeats a factor. It does not create multifactor authentication.",
        "Biometric matchers make two errors, and managers live with both. A false accept admits the wrong person. A false reject turns away the right person. The crossover error rate is where those two curves meet, and a lower crossover is a better balanced matcher. Pushing false accepts toward zero by rejecting almost everyone protects the door on paper and locks out staff in practice. That is an availability problem, and on a safety-critical door it is a safety problem too.",
      ],
      bullets: [
        "Know, have, and are are different factors. Two passwords are one factor twice.",
        "Multifactor means at least two different categories, not two secrets.",
        "False accept rate is the share of impostors the matcher lets in.",
        "False reject rate is the share of legitimate users the matcher turns away.",
        "Crossover error rate is where those curves meet. Lower is a better balance.",
        "A tiny false-accept rate with a miserable false-reject rate locks people out.",
      ],
      terminal: {
        title: "Matcher notes",
        lines: [
          "Two passwords: still something you know",
          "Token plus PIN: have and know",
          "FAR: wrong person admitted",
          "FRR: right person refused",
          "CER: where the curves meet",
          "Lower CER: better balance",
          "Near-zero FAR, high FRR: lockouts",
        ],
      },
      examAngle:
        "When a stem calls two passwords multifactor, reject that label. When a biometric almost never accepts an impostor, ask who gets locked out and what they will bypass.",
    },
    {
      id: "access-models",
      title: "Access models",
      paragraphs: [
        "The model is the rule for who is allowed to decide. In discretionary access control, the owner of the resource grants and revokes access. In mandatory access control, the system enforces labels, and a user who can read something sensitive cannot simply pass that access downward to someone with a lower clearance. Ownership of the file does not override the label.",
        "Role-based access control puts permissions on roles and puts people in roles. Attribute-based access control evaluates attributes of the user, the resource, and the context, such as region, network, or shift. Rule-based access control applies system rules, such as time of day, including to people who already hold a role. A rule is not a role. Calling a clock restriction role-based is a common mix-up.",
      ],
      bullets: [
        "DAC: the owner grants access and can take it back.",
        "MAC: the system enforces labels. The user cannot pass access downward.",
        "RBAC: permissions belong to roles. People receive access by membership.",
        "ABAC: decide from attributes of the user, the resource, and the context.",
        "Rule-based: system rules such as time of day, not job titles.",
        "Do not treat a role name and a system rule as the same model.",
      ],
      terminal: {
        title: "Which model spoke",
        lines: [
          "Owner added a partner: DAC",
          "Label blocked the downward copy: MAC",
          "Permissions live on the role: RBAC",
          "Region, shift, and network: ABAC",
          "Denied after 20:00 even for traders: rule",
          "A job title is not a clearance label",
        ],
      },
      examAngle:
        "Sort the stem by who decides: the owner, a label, role membership, attributes, or a system rule such as the clock. Rule-based and role-based are not interchangeable names.",
    },
    {
      id: "join-move-leave",
      title: "Join, move, leave",
      paragraphs: [
        "Access should arrive with the job and leave when the job changes. Privilege creep is what happens when a person moves from payroll to tax to payables and every old right stays. Nothing has to look malicious for the condition to matter. The extra rights are unused authority, and unused authority is still authority. Periodic access review finds it. Removal has to be part of the move, not a favor.",
        "Leaving is a harder test. An orphan account is a live identity with no owner, usually because deprovisioning never ran when the person left. Fast removal, or a disable that actually stops use, is the control. Service accounts need an owner too, even though no human logs in as that name. Copying a long-tenured coworker on day one imports their creep before the new person has done any work.",
      ],
      bullets: [
        "Grant the role the job requires. Do not clone a veteran's exceptions.",
        "Privilege creep is leftover access after a job change.",
        "Access review plus removal is the control for creep, not trust in the person.",
        "Orphan accounts are a deprovisioning failure. Disable them and name an owner if one must remain.",
        "Service accounts need a living owner for purpose, rights, and the secret.",
        "Exit checklists that skip the identity system leave the door open.",
      ],
      terminal: {
        title: "Movers and leftovers",
        lines: [
          "New hire: role for the job, not a clone",
          "Transfer: add the new, remove the old",
          "Creep: three jobs, one combined login",
          "Review: take back what the job does not need",
          "Leaver: disable on the way out",
          "No owner on a live account: orphan",
          "svc-batch: still needs a named owner",
        ],
      },
      examAngle:
        "If someone changed jobs and kept every prior grant, call it privilege creep and remove the extra access. If the person is gone and the account still works, call it a deprovisioning failure.",
    },
    {
      id: "federation-and-single-sign-on",
      title: "Federation and single sign-on",
      paragraphs: [
        "Single sign-on uses one authentication for many applications. Users stop keeping a pile of passwords, which can be a real gain, but the identity provider becomes a high-value target. If that authentication is stolen or the provider is compromised, the blast radius is every application that trusted the login. Convenience does not shrink the provider's importance. It concentrates it.",
        "Federation is a different relationship. Another organization asserts that a person is who they claim to be, and you rely on that assertion only as far as the agreement allows. SAML and OpenID Connect are ways to carry such an assertion. They do not decide what the person may do in your systems. You still authorize locally. An assertion is not a blank check, and it does not cover people the agreement never named.",
      ],
      bullets: [
        "SSO is one authentication opening many applications.",
        "The identity provider is a high-value target because of that reach.",
        "Federation means another party asserts identity. You do not collect their passwords.",
        "Trust only the population and the purpose named in the agreement.",
        "Authorize locally. Map the asserted identity to your own permissions.",
        "An assertion protocol carries the claim. It does not own your access decisions.",
      ],
      terminal: {
        title: "Who is trusted for what",
        lines: [
          "One login, many apps: SSO",
          "Provider down or stolen: wide blast",
          "Partner asserts the person: federation",
          "Agreement sets how far trust goes",
          "Your system still allows or denies",
          "Assertion is not local admin",
          "Unlisted staff are outside the trust",
        ],
      },
      examAngle:
        "Do not let a stem treat federation as a transfer of authorization. The other party proves identity within the agreement, your organization still decides what that identity may do, and single sign-on concentrates risk in the identity provider.",
    },
    {
      id: "privileged-access-and-sessions",
      title: "Privileged access and sessions",
      paragraphs: [
        "Privileged access is ordinary access with worse consequences, so the identity has to be even clearer. A shared root password, or any shared administrator secret, destroys accountability because the log names a role instead of a person. Prefer an individual administrative account, elevate it just in time for the task, and log the session. A chat message that says who probably used root is not a substitute for that record.",
        "Two everyday settings carry the same managerial tradeoff. A lockout threshold resists online guessing and also lets someone lock a legitimate user out by trying. Tighter is not automatically better. Session idle time should match the sensitivity of the data and the action. An eight-hour window may fit a low-impact kiosk and be reckless on a wire desk. One global number hides that difference.",
      ],
      bullets: [
        "Shared administrator passwords make the actor unknowable.",
        "Use individual admin accounts, not a team secret.",
        "Elevate just in time, then drop back. Standing admin rights linger.",
        "Log the privileged session so the action has a named person and a time.",
        "Lockout trades guessing resistance against availability, including hostile lockouts.",
        "Match session timeout to sensitivity. Do not reuse one idle time everywhere.",
      ],
      terminal: {
        title: "Admin hour",
        lines: [
          "Shared root: log says root, not a person",
          "Named admin account: accountability starts",
          "Elevate for the change, then stop",
          "Session record: who did what",
          "Lockout of 1: guessing down, lockouts up",
          "Wire desk idle: short",
          "Kiosk idle: can be longer",
          "Same timeout everywhere: a hidden choice",
        ],
      },
      examAngle:
        "If the stem cannot name the human who used an administrative secret, accountability has already failed. Choose individual accounts, just-in-time elevation, and session logging over a better hiding place for a shared password.",
    },
  ],
};

export default guide;
