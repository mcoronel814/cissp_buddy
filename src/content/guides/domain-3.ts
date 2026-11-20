import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 3,
  overview:
    "Security architecture is the set of choices that still hold after a single control fails. On this domain the question is rarely which product to buy. It is which principle, model, or placement matches the harm in the stem: disclosure, tampering, or people unable to leave a room.\n\nTreat cryptography, certificates, physical zones, and cloud boundaries as control choices with a cost. A hash does not hide data. A certificate does not keep a private key safe. A provider does not absorb the risk of what you configure. When two answers both sound strict, pick the one that matches the asset and the failure you are actually facing.",
  sections: [
    {
      id: "principles",
      title: "Principles that show up in the stem",
      paragraphs: [
        "Most stems in this area describe a control that is too wide, too secret, too complex, or too harsh for the people who must use it. Least privilege narrows a grant to the work. Defense in depth assumes the first layer fails and puts a different barrier behind it. Complete mediation checks every access, not the first one in a session. If a cached allow covers a different object, mediation was skipped.",
        "Open design says a mechanism should remain sound when the diagram is known. Economy of mechanism prefers a small set of rules people can reason about. Secure defaults start closed and add exposure on purpose. Psychological acceptability asks whether a person can live with the control. A harsh password rule that people dodge has already failed. Life safety overrides a lock: an occupied door that stays shut on power loss can trap people. Fail that door open. People outrank confidentiality.",
      ],
      bullets: [
        "Least privilege: standing access matches the job, and exceptions are temporary.",
        "Defense in depth: a second, different barrier must still exist after the first fails.",
        "Complete mediation: every request is decided, including the next object in the same session.",
        "Open design and economy of mechanism: inspectable, and simple enough to operate.",
        "Secure defaults and psychological acceptability: closed at the start, usable on a real Tuesday.",
        "Occupied exits fail open. Fail secure is for an asset when people are not trapped behind the control.",
      ],
      terminal: {
        title: "Stem test",
        lines: [
          "Too wide a grant? Least privilege.",
          "One bug owns everything? Add a real second barrier.",
          "First click was checked, later click was not? Mediation.",
          "Safety depends on hiding the diagram? Open design fails it.",
          "Nobody can explain the rules? Economy of mechanism.",
          "People wrote the secret down? Acceptability.",
          "Fire alarm and a locked occupied door? Fail open.",
        ],
      },
      examAngle:
        "When two answers both add a control, prefer the one that changes the failing decision in the stem. A banner, a faster server, or a hidden diagram does not fix an over-broad grant or a door that can trap people.",
    },
    {
      id: "models",
      title: "Models and what they protect",
      paragraphs: [
        "Models are easy to swap on a timed question because the arrows sound similar. Bell-LaPadula protects confidentiality. A subject does not read up, above their clearance, and does not write down, into a lower label where more people can read the content. The weekly brief that keeps absorbing higher-classified detail is a write-down problem. The model does not care whether the brief is accurate. It cares who else can read it.",
        "Biba protects integrity and reverses the arrows. No read down, so trusted logic does not ingest untrusted input. No write up, so a low-integrity process cannot overwrite a high-integrity store. Clark-Wilson is also integrity, but through well-formed transactions and separation of duties, not a lattice. Brewer-Nash, the Chinese Wall, is about conflict of interest. Once a person sees one side of a conflict class, the other side is refused. It is not a clearance and it is not a statement about which client is more accurate.",
      ],
      bullets: [
        "Bell-LaPadula: confidentiality, no read up, no write down.",
        "Biba: integrity, no read down, no write up.",
        "If the harm is leakage to a wider label, do not pick Biba.",
        "If the harm is corruption by lower-quality data, do not pick Bell-LaPadula.",
        "Clark-Wilson: constrained data changes only by a program that enforces the rules, and duties are split.",
        "Brewer-Nash: dynamic refusal based on a conflict class the subject has already touched.",
      ],
      terminal: {
        title: "Arrow check",
        lines: [
          "Secret flowing to a lower label: Bell-LaPadula.",
          "Junk flowing up into a setpoint: Biba.",
          "Drafter cannot post their own balanced entry: Clark-Wilson.",
          "Saw client A, now refused client B: Brewer-Nash.",
          "Same arrows as confidentiality? You picked the wrong model for integrity.",
        ],
      },
      examAngle:
        "Memorize the goal before the arrows. Confidentiality and integrity use opposite read and write rules, and a conflict wall is neither.",
    },
    {
      id: "crypto-choice",
      title: "Cryptography as a control choice",
      paragraphs: [
        "Pick the property first. A hash, checked against a value that traveled a different path, tells you whether the bytes changed. It does not hide them. Encryption is the confidentiality control. It is a poor substitute when staff must read the file and you only feared tampering. A signature, produced with a private key that stays with the signer, gives authenticity and supports non-repudiation of that content. A hash sitting in the same folder as the file can be replaced with the file.",
        "Passwords are not encrypted so someone can read them back. Store a salted hash from a slow password function, and recover access by resetting it. A salt keeps identical passwords from sharing one digest. A slow function makes guessing expensive. Symmetric encryption is the fast choice for bulk data and the awkward choice for key distribution. Asymmetric encryption is slower and is how you wrap a short-lived key or check a signature. Hybrid designs are the normal engineering answer, not a compromise that means you skipped a step.",
      ],
      bullets: [
        "Hash: integrity. Encryption: confidentiality. Signature: authenticity and non-repudiation if the private key stays private.",
        "A signature is not a substitute for access control on the system that holds the file.",
        "Never store recoverable passwords. Salt plus a slow function. Reset, do not read back.",
        "Symmetric: fast, shared secret to distribute. Asymmetric: slower, public key can be shared, private key cannot.",
        "Hybrid: symmetric for the bulk, asymmetric to deliver the short key or to sign.",
        "Reversible encodings and keys stored beside the ciphertext are not controls.",
      ],
      terminal: {
        title: "Property picker",
        lines: [
          "Changed or not changed? Hash, from a path you trust.",
          "Hidden from readers? Encrypt.",
          "Which person approved this exact text? Sign with their private key.",
          "User forgot a password? Reset against a salted slow hash.",
          "Gigabytes nightly? Symmetric data, asymmetric key wrap.",
          "Public key mailed around? Fine. Private key mailed around? Failure.",
        ],
      },
      examAngle:
        "If the stem says staff must read the content, do not choose encryption as the integrity answer. If the stem says support must read the password back, that choice is the defect.",
    },
    {
      id: "keys-trust",
      title: "Keys, certificates, and trust",
      paragraphs: [
        "A certificate authority binds a name to a public key and states a validity period. Relying parties trust that binding only while they still have reason to. Theft of the private key does not wait for the end date, so revocation exists. A certificate that has not expired can still be a certificate you must stop trusting today. Publishing the private key, or waiting quietly for expiry, leaves verifiers accepting a key someone else can use.",
        "Private-key custody is the hard problem that remains after any one revocation. The next laptop, token, or service account can walk off with the next key. Measured boot, often anchored in a TPM or similar hardware root, is a different trust decision. The platform measures the startup chain and lets you refuse to treat the system as intact when a measured component changed. That is a check before trust. It is not disk encryption, and it is not a login banner.",
      ],
      bullets: [
        "A CA binds an identity to a public key. It does not normally hold the subject's private key.",
        "Validity dates are a planned window, not an incident response.",
        "Revoke when custody of the private key is in doubt. Tell verifiers.",
        "Custody is ongoing: tokens, hardware modules, and who can cause a signature.",
        "Measured boot compares the startup chain with expected measurements before you trust the system.",
        "Encryption of a disk does not measure firmware or a boot loader.",
      ],
      terminal: {
        title: "Trust stops where",
        lines: [
          "Name bound to a public key: the certificate.",
          "Private key stolen today, expiry next year: revoke.",
          "Key material in a mailbox: custody already failed.",
          "Startup components measured and checked: then trust the system.",
          "Drive encrypted, boot path unknown: confidential disk, unproven boot.",
        ],
      },
      examAngle:
        "Expiry does not heal compromise. If the stem's private key left the owner's control, the next action is revocation plus a new key, not a rename and not a wait.",
    },
    {
      id: "physical",
      title: "Physical and environmental",
      paragraphs: [
        "Architecture includes the room. A processing zone should control who can walk to the hardware, not only who knows a password. Locks, visitor handling, and separate areas for sensitive work are part of the same decision as the logical grant. Site choice matters when flooding, neighbors, or a loading dock full of exhaust can reach the equipment. Shared hallways that let guests pass between racks are a trust boundary you forgot to draw.",
        "Fire, water, and HVAC are availability and safety controls that can fight each other if you ignore people. Suppression and alarm design should get occupants out. Water from a room above, a leaky pipe, or a badly aimed line can destroy equipment that was logically well secured. Air handling shared with a dock or a kitchen pulls the wrong environment into a machine room. Some leakage risk is about where a workload runs. If untrusted tenants share hardware with sensitive work, place that work on a platform you control.",
      ],
      bullets: [
        "Zone sensitive processing. A hallway is not a cage.",
        "Locks support the zone. A lock that traps occupants on alarm or power loss is the wrong failure mode.",
        "Water paths include floors above, pipes, and suppression residue. Keep equipment out of the obvious drip line.",
        "HVAC should match the room. Do not share dirty or uncontrolled air with the machine space.",
        "Site selection considers flood, neighbors, and whether you can actually control the perimeter.",
        "Shared hardware with untrusted workloads is a placement decision. Move the sensitive job.",
      ],
      terminal: {
        title: "Room check",
        lines: [
          "Who can walk to the rack?",
          "What is on the floor above?",
          "Where does the air come from?",
          "Can people leave if power dies?",
          "Who else runs on this hardware?",
          "A poster did not answer any of these.",
        ],
      },
      examAngle:
        "Physical questions are still security questions. If the stem mixes a leak risk with a pipe or a public walkway, the answer is where the system lives, not a stronger password.",
    },
    {
      id: "shared-cloud",
      title: "Shared technology and cloud split",
      paragraphs: [
        "Shared responsibility is a boundary, not a slogan that the provider handles security. The provider secures the platform they offer: the facilities and the parts of the stack they operate. The customer secures what they configure and what they put in it. An open storage container, a wild administrative role, a missing revocation, or data left readable in a backup are customer outcomes even when the building is excellent. Read the stem for who had the decision the failure required.",
        "The same split shows up in any shared technology, not only a public cloud brochure. A landlord may own the camera in the hallway while you own the badge rule on the lab. A platform team may patch the host while the application team exposes a debug page. Moving a system does not move your obligations with it unless the contract and the control actually changed hands. Ask what you can still misconfigure after the migration. That list is still yours.",
      ],
      bullets: [
        "Provider: the platform they operate. Customer: configuration, data, identities, and how you use the service.",
        "Never answer that the provider handles security.",
        "An open share or an over-broad role is usually the customer's decision.",
        "Backups, keys, and revocation do not become someone else's job because the disk is virtual.",
        "In any tenancy, list what you can still change. That list is your control surface.",
        "Do not put the most sensitive job on a platform shared with people you do not trust, and do not pretend the floor plan fixed the application.",
      ],
      terminal: {
        title: "Who owns the miss",
        lines: [
          "Building, host hardware, and the service they run: ask what they operate.",
          "Identity rule, open container, public endpoint: the customer configured it.",
          "Data you uploaded: you still own the classification and the backup.",
          "Private key in your tenant: their building will not custody it for you.",
          "Migration finished: rerun the list of what you can mis-set.",
        ],
      },
      examAngle:
        "If the stem offers the provider handles security, reject it. Score the answer that names the party who could have changed the failing setting.",
    },
  ],
};

export default guide;
