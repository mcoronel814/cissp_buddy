import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 8,
  overview:
    "Software development security is the habit of treating abuse cases as requirements while the design is still cheap to change. A flaw found after customers depend on the feature costs a delay, a retrofit, and sometimes a notice. The point of early review is not paperwork. It is deciding what the system must refuse before the team paints the buttons.\n\nThe defects in this domain repeat. Untrusted data is executed as a command, a browser runs content it should have displayed, the server trusts a hidden button, a password can be turned back into itself, or a library and a pipeline nobody pinned drift under the release. Learn the control that matches the defect. The exam is rarely asking for a tool brand.",
  sections: [
    {
      id: "d8-s01",
      title: "Security is a requirement",
      paragraphs: [
        "If a behavior must be true for the product to be safe, it is a requirement, with an owner, a test, and a place in the design. Authorization, logging limits, session lifetime, and how secrets are kept are not decorations a security partner adds the week of launch. Finding a missing server-side check after the backlog is closed means reopening design, build, and test under a date. That is the expensive path. A banner asking users to behave is not a late substitute for the requirement.",
        "Threat modeling at concept level asks three questions before vendors and frameworks are precious. What must this system protect? From whom, including careless insiders and neighboring systems? Where is the boundary, and what crosses it? Those answers become requirements. They are not a break-in guide, and they are not a production test of a system that does not exist yet. A workshop that demands sample attacks before the boundary is named has started at the wrong end.",
      ],
      bullets: [
        "Security requirements are requirements. Put them in the backlog early.",
        "Late design fixes are more expensive than early ones.",
        "Hiding a control or posting a warning does not create the missing requirement.",
        "Concept-level threat modeling names assets, actors, and the boundary.",
        "Do not turn that workshop into an attack procedure.",
      ],
      terminal: {
        title: "Before code",
        lines: [
          "Write the security behavior as a requirement",
          "Give it a test",
          "Model assets, actors, and boundary",
          "Stop before attack steps",
          "A warning banner is not a control",
          "Production is the expensive place to learn",
        ],
      },
      examAngle:
        "If the team meets security at the deploy meeting, the miss is timing. Choose the answer that puts the rule in design, not the answer that hides the button or tests a system that is not specified yet.",
    },
    {
      id: "d8-s02",
      title: "Defects the question is pointing at",
      paragraphs: [
        "Injection means untrusted data is treated as a query or a command. The typed value has to stay data. Parameterized queries do that by separating the statement from the input. A least-privilege database account limits how far a mistake can reach. Moving the field to another page, encrypting the disk, or hashing the query text does not fix the way the statement is built. If payroll tables are writable by a search feature, least privilege was never applied.",
        "Cross-site scripting means untrusted content runs in someone else's browser. Encode on output so the browser shows text, and keep a content security policy as a backstop. Broken access control means the server did not check that this caller may take this action on this object. Hiding a button is not that check. Misconfiguration is the deployed shape: default credentials, open storage, verbose production errors, and features nobody needs.",
      ],
      bullets: [
        "Injection: parameterized queries plus a least-privilege database account.",
        "Cross-site scripting: encode on output, with a content security policy behind it.",
        "Broken access control: authorize every request on the server, including direct object identifiers.",
        "A hidden button, a banner, or a relocated field is not the control.",
        "Misconfiguration includes default credentials, open storage, verbose errors, and unused features.",
      ],
      terminal: {
        title: "Match the defect",
        lines: [
          "Injection: query and data stay apart",
          "Cross-site scripting: encode on the way out",
          "Access: server checks the object",
          "Hidden UI is not authorization",
          "Defaults and open storage are misconfiguration",
          "Name the class, then the control",
        ],
      },
      examAngle:
        "Match the story to the class, then pick the control that changes the behavior the stem showed. A browser running stored content is not injection, and a refund without a server check is not a cryptography problem.",
    },
    {
      id: "d8-s03",
      title: "What each review can see",
      paragraphs: [
        "Static review, often called SAST, inspects code without running it. It can flag a concatenated query or a missing encode in a template. It cannot see a setting that appears only when the app is deployed, and it cannot know that production turns a debug flag on. Dynamic review, often called DAST, runs the application and reports what that run observed. It misses the paths, roles, and states it did not exercise. A clean dynamic scan is not a tour of the whole product.",
        "Dependency review inventories libraries. It does not by itself decide that a flagged function is reachable. Manual review can catch a design tools do not name, such as a refund rule that lives only in the client. None of these replaces the others. Bought software still needs three answers: how updates arrive, what you do if the vendor disappears, and whether you are allowed to test it before you rely on it.",
      ],
      bullets: [
        "SAST sees code and misses runtime configuration.",
        "DAST sees a running app and misses paths it did not exercise.",
        "Dependency review is an inventory, not an exploitability ruling.",
        "Manual review can catch design issues tools do not name.",
        "A CI gate can block a known-bad pattern. It is not a sign-off by itself.",
        "Purchased software still needs an update path, an exit, and a right to test.",
      ],
      terminal: {
        title: "Review limits",
        lines: [
          "SAST: code, not the live config",
          "DAST: only paths it hit",
          "Dependencies: a list, not a verdict",
          "People can see a bad design",
          "A gate is not sign-off",
          "Bought code still needs questions",
        ],
      },
      examAngle:
        "The stem usually names what was looked at: reading source does not prove a production setting, and a scanner does not prove every path. Do not collapse these methods into one magic test.",
    },
    {
      id: "d8-s04",
      title: "Dependencies and the pipeline",
      paragraphs: [
        "You cannot protect components you cannot name. Pin versions so a floating tag cannot change the product overnight. A library scan is a queue, not a ruling that the service is exploitable and not a rule that any newer version stops the release. Someone owns the item and the due date. Compiling successfully does not pin what you shipped, and a verbal promise from the person who copied the files is not an inventory.",
        "The pipeline that produces the artifact is part of the product. If several people can edit build steps with no review, a signature on the output only blesses whatever those edits do. Protect the pipeline so change is visible, sign the artifacts, and have production reject what it cannot tie to that build. A shared zip password mailed with the file is not a signature. A laptop compile with no record is not a pipeline. A CI gate is not the whole sign-off.",
      ],
      bullets: [
        "Pin versions. Know what you actually ship.",
        "A scanner inventory is a queue, not an exploitability decision.",
        "Signed artifacts matter only if production checks them.",
        "The pipeline itself must resist silent, unreviewed edits.",
        "A CI gate can block a known-bad pattern and still is not approval to ship.",
        "A filename, a shared password, or a laptop build is not a release identity.",
      ],
      terminal: {
        title: "Build integrity",
        lines: [
          "Pin the version",
          "Inventory is not exploitability",
          "Review pipeline edits",
          "Sign the artifact",
          "Production verifies the signature",
          "A gate blocks patterns; people still sign off",
        ],
      },
      examAngle:
        "Floating versions and an editable pipeline are the story of a product you do not really know. Choose pinning, review, and a checked signature over a tool that merely lists libraries or a password sent with the file.",
    },
    {
      id: "d8-s05",
      title: "Data stores and APIs",
      paragraphs: [
        "Passwords are stored as a slow salted hash so a stolen table cannot be read back by support. Encryption is the wrong control because it is meant to be reversed with the key. Reset a forgotten password instead of revealing it. Disk encryption protects stolen media. It does not separate database accounts, and it does not authorize an API call. A perfectly encrypted disk still fails if the application connects as a superuser.",
        "An API authenticates the caller and then authorizes the specific object. A valid partner credential that can name any account is an access-control failure, not a success of authentication. Logs of these calls should show the security event: who called, what they asked for, and how it ended. They must not store passwords or full payment card numbers, even when fraud review wants a rich line. A key written on the same log line as a secret is not a control.",
      ],
      bullets: [
        "Store passwords with a slow salted hash, never reversible encryption so support can read them back.",
        "Disk encryption does not replace database account separation.",
        "Authenticate the API caller and authorize the specific object.",
        "Logs record security events and omit passwords and full card numbers.",
        "Stopping all logging is not the fix for a log that captured too much.",
      ],
      terminal: {
        title: "Store and allow",
        lines: [
          "Slow salted hash, then reset",
          "Encryption reverses; a password hash should not",
          "Disk key is not a database role",
          "Credential is not object permission",
          "Log the event, not the secret",
          "Full card numbers stay out of logs",
        ],
      },
      examAngle:
        "If support can read the password back, it is not stored correctly, and if a valid credential can read any object, authentication worked while authorization did not. Disk encryption is almost never the best answer to an application-layer question.",
    },
    {
      id: "d8-s06",
      title: "Environments and secrets",
      paragraphs: [
        "Dev, test, and production stay separate because their access, logging, and audience are not the same. Copying a full production customer database into a shared dev environment so a bug is easier to see is a data-handling failure. Urgency does not re-label the data. Contractors, verbose logs, and laptop snapshots then carry rows that never belonged there. Use a sanitized or synthetic set that still shows the bug, in an environment whose access matches the sensitivity.",
        "Secrets do not belong in source control. A token committed so a script runs on a new laptop is already outside your intent once the branch is cloned. Deleting the line in a later commit cleans the tip of the file and leaves history, forks, and backups. Rotate the secret so those copies stop working. Renaming the repository does not invalidate a credential. Encrypting one laptop does not collect every clone. The same habit applies to keys in tickets, chat, and pipeline logs: if it spread, replace it.",
      ],
      bullets: [
        "Keep dev, test, and production separate.",
        "Production data in dev is a data-handling failure, even for an urgent bug.",
        "Prefer sanitized or synthetic data sized to the test, not a full customer copy.",
        "Do not commit secrets. If one lands in history, rotate it.",
        "A follow-up delete, a rename, or one encrypted laptop does not undo a leaked credential.",
      ],
      terminal: {
        title: "Separation",
        lines: [
          "Dev is not a production copy",
          "Sanitize before you reproduce",
          "Secrets stay out of source",
          "Delete is not rotate",
          "History and clones still count",
          "Replace anything that spread",
        ],
      },
      examAngle:
        "Urgency and a deleted line are the traps. The data still needs an environment that matches its sensitivity, and the secret still needs to be replaced, not merely hidden at the tip of the branch.",
    },
  ],
};

export default guide;
