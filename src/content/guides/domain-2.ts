import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 2,
  overview:
    "Asset security is the management of information after someone has decided it matters. The questions are about who may label it, how a copy is handled, how long it is kept, and what done looks like when the media goes away.\n\nThe trap is to treat a tool as a classification. Encryption, a vendor contract, or a cheap disk does not choose the label and does not retire the duty. The label follows the information, including backups and extracts, until a destruction method you can account for.",
  sections: [
    {
      id: "why-it-is-management",
      title: "Why asset security is a management problem",
      paragraphs: [
        "Assets in this domain are mostly information and the media that hold it. The hard part is not the inventory spreadsheet. It is deciding how much harm a loss would cause, and then making that decision visible to the person holding the laptop at a client site. A program that classifies in a register and handles in the hallway as if nothing was marked will fail the stem that asks what is missing at the point of use.",
        "Management owns the scheme: the levels, the handling rules for each level, and the consequences of ignoring them. Practitioners implement the rules. When a stem offers a faster label, a personal copy, or a vendor who will figure it out, the best answer is the one that keeps the decision with the owner and the handling with a rule someone can follow.",
      ],
      bullets: [
        "Classification is a harm decision, not a file-name convention.",
        "Handling rules have to be usable by the person who has the copy.",
        "A tool does not choose the label.",
        "Copies, backups, and extracts carry the information with them.",
        "End of life is the last handling step, not the moment the label falls off.",
      ],
      terminal: {
        title: "questions to ask of a file",
        lines: [
          "Who decided the label?",
          "Can the holder see the label?",
          "Which state is this copy in?",
          "How long is the purpose still real?",
          "What destruction can we account for?",
        ],
      },
      examAngle:
        "If the stem is about a convenient downgrade, the best answer keeps the label tied to harm. Speed is not a classification level.",
    },
    {
      id: "classification-and-handling",
      title: "Classification and handling",
      paragraphs: [
        "An organization picks its own level names. What matters is that each level has handling rules for storage, transmission, printing, and disposal, and that people can tell which level they are holding. Public still needs integrity. Confidential still needs a rule for laptops. The names are local. The mistake is a level with no handling, or handling that ignores the level.",
        "Labeling is the mark on the asset: a header, a watermark, a tag, a cover sheet. Classification without labeling forces every later person to remember a register they are not looking at. Over-labeling everything as the highest level is its own failure, because then the rules for the highest level are ignored in self-defense. The owner's job is a true label. The organization's job is rules that can be lived with.",
      ],
      bullets: [
        "Each level needs handling, not just a color.",
        "Label where the asset is used, not only in a database.",
        "Public data still needs integrity and change control.",
        "Marking everything secret trains people to ignore marks.",
        "A file name is not a label.",
      ],
      terminal: {
        title: "label vs decision",
        lines: [
          "classification  the owner's harm decision",
          "label           the mark a handler can see",
          "handling        storage, transit, print, disposal",
          "public          readers may be anyone",
          "public          editors are still controlled",
        ],
      },
      examAngle:
        "Separate the decision from the mark. A stem about a road laptop is usually asking for a label, not for a second entry in a system of record.",
    },
    {
      id: "roles-around-data",
      title: "Roles around data",
      paragraphs: [
        "The owner decides classification, who may have access at a business level, and when an exception is real. The custodian keeps and handles the asset in line with that decision: permissions, backups, media, disposal. Users follow the rules. A privacy or legal partner may set duties around personal data, but they do not become the owner of every file they advise on.",
        "Employment is not ownership. Holding a laptop is not ownership. Hosting the disks is not ownership. Refusing a bad copy does not transfer ownership to the person who refused. If the owner is away, exception authority has to have been delegated. It does not fall to whoever is impatient. When a vendor hosts the system, the business that decides the purpose still owns the data, and the vendor is held to the owner's handling rules by contract.",
      ],
      bullets: [
        "Owner: classify, authorize, accept exceptions.",
        "Custodian: apply handling, including saying no.",
        "User: follow the label. Do not invent a lower one.",
        "Vendor: custodian or processor, not the owner.",
        "Hardware title is not data ownership.",
      ],
      terminal: {
        title: "who may say yes",
        lines: [
          "change the label?     owner",
          "apply the rule?       custodian",
          "request a copy?       user",
          "host the bytes?       vendor, still not owner",
          "employee on leave?    not an automatic delegate",
        ],
      },
      examAngle:
        "When someone demands a copy the label forbids, the custodian is right to wait for the owner. Rank and impatience are not the owner role.",
    },
    {
      id: "where-data-sits",
      title: "Where data sits",
      paragraphs: [
        "Data at rest is stored: a disk, a backup, a tape, a laptop that is closed. Data in transit is moving across a path: a query on the wire, a file upload, mail. Data in use is being handled: in memory, on a screen, in a support console, in a printed page on a desk. A control is chosen for a state. It does not follow the data by sympathy.",
        "Encrypting a backup protects that backup at rest. TLS protects a channel in transit. Neither one covers a console that prints a full card number for a support agent. That is use, and the fix is to stop showing the value and to limit who can open the console. Teams that point at one strong control and call the environment finished have skipped a state. Name the state the stem is actually in.",
      ],
      bullets: [
        "Rest: stored. Transit: on a path. Use: being handled.",
        "Disk encryption is a rest control for the volume it covers.",
        "A secure channel does not relabel the file it delivered.",
        "A cleartext screen is data in use.",
        "Each copy is in its own state and needs its own decision.",
      ],
      terminal: {
        title: "state check",
        lines: [
          "backup file encrypted     rest, that file only",
          "TLS on the query          transit, that path only",
          "full number on a console  use, still exposed",
          "one control, three states is a gap",
          "name the state before the tool",
        ],
      },
      examAngle:
        "The best answer names the unprotected state. A stem that already encrypted the disk and the wire is pointing at use.",
    },
    {
      id: "retention-and-sanitization",
      title: "Retention and sanitization",
      paragraphs: [
        "Retention is how long a purpose justifies keeping the information. When the purpose ends, destruction has to be something you can stand behind. Keeping recordings forever because storage is cheap enlarges the breach, the legal production, and the handling burden. Renaming a folder so the schedule no longer matches is evasion. The schedule applies to the information, whether it is paper, audio, or a disk image.",
        "Sanitization has to match the media and the classification. Clearing may be enough for ordinary reuse of low-sensitivity media. Purging aims at laboratory recovery. Destroying ends the media as media. Degaussing scrambles magnetic storage. It does not erase an SSD. Deleting the files the operating system shows, or a quick format, is not destruction of confidential flash. End of life includes custody until the destruction actually happens.",
      ],
      bullets: [
        "Keep for a purpose. Then destroy.",
        "Cheap storage is not a retention decision.",
        "A backup is classified like the data it restores.",
        "Degauss magnetic disks. Do not pretend it wipes flash.",
        "Match clear, purge, or destroy to the label and the media.",
        "Untracked bins are not an end state.",
      ],
      terminal: {
        title: "end of media",
        lines: [
          "clear    logical sanitize, ordinary reuse",
          "purge    resist lab recovery",
          "destroy  media is finished",
          "degauss  magnetic only, not SSD",
          "delete   usually not enough",
          "custody  until destruction is real",
        ],
      },
      examAngle:
        "If the media is an SSD and the suggestion is a degausser, the method is wrong before you debate the vendor. Then check whether the label demanded destruction anyway.",
    },
    {
      id: "privacy-and-vendors",
      title: "Privacy and vendors",
      paragraphs: [
        "Privacy duties in this domain are principles, not a tour of statute numbers. Collect what the purpose needs. Tell people what you are doing. Do not keep it longer than that purpose supports. Do not reuse it for a quiet second purpose. Extra fields on a signup form are not free. Each identifier is something you must protect, correct, and eventually destroy. A visible field is notice, not a justification.",
        "Scoping a baseline means dropping requirements that do not apply to this system, such as a smart-card login on a host with no local users. Tailoring means adjusting how an applicable requirement is met. Neither word means deleting the inconvenient controls. When a vendor hosts the service, scope and tailor what you ask of them, and keep ownership. The contract should say classification, location, retention, subprocessors, and how the data comes back or is destroyed. An audit report is evidence about their controls. It is not a transfer of title.",
      ],
      bullets: [
        "Minimization: collect for the purpose you can name.",
        "Notice is not the same as a justified field.",
        "Retention limits are ceilings, not a reason to hoard.",
        "Scoping: does this requirement apply here?",
        "Tailoring: how will an applicable requirement be met?",
        "The vendor hosts. The business still owns.",
      ],
      terminal: {
        title: "vendor still not owner",
        lines: [
          "purpose decides what you collect",
          "extra ID fields add duties",
          "scope drops what cannot apply",
          "tailor how the rest is met",
          "contract binds handling to the label",
          "audit report is evidence, not title",
        ],
      },
      examAngle:
        "A stem about a hosted platform is still an ownership question. The best answer keeps classification with the business and puts handling duties in the contract.",
    },
  ],
};

export default guide;
