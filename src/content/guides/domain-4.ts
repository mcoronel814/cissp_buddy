import type { StudyGuide } from "../../types";

const guide: StudyGuide = {
  domainId: 4,
  overview:
    "Network questions in this set are about paths and blast radius. A packet is allowed, inspected, or refused somewhere along a route, and each device on that route can see a different amount of the conversation. Protocol trivia is a distraction when the stem is really asking where trust was assumed.\n\nDefault deny, segmentation, and channels each close a different gap. TLS does not authorize an application request. A guest passphrase is not a person. A detector that can block can also knock over a line. When you read a stem, name the path, name what must stay up, and then pick the control that sees the thing you are worried about.",
  sections: [
    {
      id: "boundaries",
      title: "Boundaries, not trivia",
      paragraphs: [
        "Start by drawing who should not be able to reach whom. A flat network puts the public site, the user machines, and the data store in one blast radius, so one foothold is a short walk to everything else. That design fails open in practice even if a perimeter device exists, because the perimeter was already behind the intruder once they were inside. Segmentation is how you make an internal hop cross a real decision.",
        "Zero trust is the same drawing with a stricter rule. Do not trust a packet only because its source address sits in a network you named corporate. Authenticate and authorize the request. The phrase is an idea, not a product you can rename a subnet into. Management paths should also be their own boundary. If administration depends on the user network staying healthy, an incident in the office takes the consoles with it. A jump host reduces how many admin doors face the outside, and it still needs strong authentication.",
      ],
      bullets: [
        "Draw zones before you debate products. Blast radius is the question.",
        "Flat internal networks fail open in practice. One host becomes a path to the rest.",
        "Default trust in a source network is the mistake zero trust rejects.",
        "Zero trust is not a brand name painted on an unchanged payroll rule.",
        "Separate management paths from user paths so a user-side incident does not strand administrators.",
        "A bastion or jump host narrows exposed admin entry and does not replace authentication.",
      ],
      terminal: {
        title: "Boundary questions",
        lines: [
          "If this host is lost, what else can it reach?",
          "Did we trust it because of the subnet name?",
          "Is admin riding the same path as user traffic?",
          "How many machines accept admin sessions from outside?",
          "A rename of the network did not answer these.",
        ],
      },
      examAngle:
        "Reject answers that trust a packet for its source network or that treat a flat office as simpler and therefore safer. Simpler routing can be a larger blast radius.",
    },
    {
      id: "placement",
      title: "Placing a control on a path",
      paragraphs: [
        "A firewall rule is an exception to default deny. Traffic is refused unless an owned rule permits it, in both directions that matter. An allow-any left under a pilot makes every tighter rule above it optional. Outbound deserves the same posture. Data leaving is not harmless just because inbound was strict. Put the enforcing control on a path the untrusted side cannot skip, which usually means at the service you operate, not only on a partner laptop you hope is configured.",
        "What the device can see sets the cost. A packet filter judges headers on a single packet and keeps no conversation. It is cheap and blind to whether a reply belongs to a flow you started. A stateful firewall tracks the flow, which is the right tool when you need that memory and do not need the payload meaning. An application proxy terminates the session and can enforce the protocol itself. That visibility costs latency, complexity, and a device that must understand the application.",
      ],
      bullets: [
        "Default deny. An allow is an exception with an owner. Retire pilot allow-any rules.",
        "Apply the same thinking outbound. Exits are a path.",
        "Packet filter: per packet, no flow memory, lowest cost, least context.",
        "Stateful firewall: flow memory, still not application meaning.",
        "Application proxy: sees the protocol because it terminates the session, and you pay for that.",
        "Enforce on a hop you control. A check that lives only on someone else's laptop will be skipped.",
      ],
      terminal: {
        title: "What can it see",
        lines: [
          "One packet, no memory: packet filter.",
          "This reply belongs to that flow: stateful firewall.",
          "This request breaks the application rule: proxy, and it will cost latency.",
          "Allowed conversation, abusive request inside it: the firewall was not looking at the request.",
          "Final rule is allow any: you do not have a policy.",
          "Check sits only on the partner laptop: you do not have a control.",
        ],
      },
      examAngle:
        "Match the answer to the depth the stem requires. Do not pick a proxy when flow membership is the whole problem, and do not expect a stateful device to understand an API call.",
    },
    {
      id: "channels",
      title: "Secure channels",
      paragraphs: [
        "A channel protects a path. It does not bless everything that happens at the ends. TLS protects an application session in transit: confidentiality and integrity on that connection. It does not repair an authorization bug in the page, and it does not encrypt a backup sitting on a laptop. SSH is the fitting protected channel for an administrative shell. IPsec protects IP packets between gateways or hosts and does not require each application to know. Pick the one that matches the path in the stem.",
        "Remote-access VPN connects a person or a device to a network. Site-to-site VPN connects two networks so systems on each side can reach the other side under that policy. Split tunnel means only some of the remote device traffic enters the corporate path. The rest uses the local network and skips corporate filtering and logging. That can be acceptable for bandwidth or for personal traffic, and it is still a risk decision. Do not call a person's laptop client a site-to-site tunnel.",
      ],
      bullets: [
        "TLS: application session in transit. Not application authorization. Not data at rest.",
        "SSH: administrative interactive access.",
        "IPsec: IP-layer protection between networks or hosts, independent of each application.",
        "Remote-access VPN: a user or device joins. Site-to-site: two sites are connected.",
        "Split tunnel: some traffic never crosses your controls. Accept that on purpose or do not use it.",
        "A channel is not user authentication and not a firewall policy.",
      ],
      terminal: {
        title: "Match the path",
        lines: [
          "Browser to application: TLS.",
          "Admin shell to a jump host: SSH.",
          "Gateway to gateway, all IP between them: IPsec.",
          "Person joins the clinic: remote-access VPN.",
          "Two data centers linked: site-to-site.",
          "Coffee-shop traffic stays local: split tunnel, a risk decision.",
          "Backup file on the laptop: none of the above covered it.",
        ],
      },
      examAngle:
        "If the stem celebrates TLS and then shows a logic bug or a clear backup, TLS was the wrong scope. If some destinations bypass the tunnel, say split tunnel and name the risk.",
    },
    {
      id: "detect",
      title: "Detection and prevention",
      paragraphs: [
        "Detection reports. Prevention acts. An intrusion detection system watches and alerts, which leaves a person or a later control to decide. An intrusion prevention system can block the traffic it scores as bad. On a path that keeps a plant line or a clinical system alive, a wrong block is an availability incident, not a free safety margin. Prefer alert-only where a false decision is worse than a late analyst, and block where the blast of a missed event dominates and the process can tolerate a mistake.",
        "Neither device replaces the segmentation under it. A sensor on a flat network is watching a large blast radius it may not be allowed to cut. Tuning, ownership of alerts, and a decision about fail-open or fail-closed behavior belong in the design. If the prevention device dies, does traffic pass or stop? On a safety-adjacent line, stopping may be right or it may halt operations. That choice should be made in daylight, not discovered during the first bad score.",
      ],
      bullets: [
        "IDS: detect and alert. It does not, by itself, stop the packet.",
        "IPS: can block. A false block is downtime you caused.",
        "On a line that must stay up, alerting can be the safer deployment.",
        "Decide fail-open versus fail-closed for the device itself before it fails.",
        "Alerts need an owner. A sensor nobody watches is a log file.",
        "Detection does not excuse a flat network underneath.",
      ],
      terminal: {
        title: "Block or tell",
        lines: [
          "Need a human before anyone stops traffic? IDS.",
          "Willing to drop a wrong guess to stop a known bad flow? IPS.",
          "Bad score halted the plant? That was availability, not a trophy.",
          "Sensor dies, traffic must flow: fail open, and admit the gap.",
          "Sensor dies, traffic must stop: fail closed, and admit the outage.",
          "No one owns the alert queue? You are not detecting.",
        ],
      },
      examAngle:
        "If the stem's damage is a halted line from an automatic drop, move that path to detect and alert. Do not raise a score threshold and walk away.",
    },
    {
      id: "wireless-remote",
      title: "Wireless, remote access, exposure",
      paragraphs: [
        "Wireless protection on the radio is not an identity system and not a guest design. A shared pre-shared key proves that a device knows a group secret. Everyone who saw the lobby card, including people who have left, is the same identity. Rotating it yearly still leaves a long window and a wide group. WPA2 or WPA3 describes how the link is protected. Guest isolation, a separate segment, and per-person authentication are additional decisions. Without them, guests can sit on the same network as staff.",
        "Network access control, in the form tested here, is a posture check before a device joins: encryption of the disk, patch level, or a similar health fact. A healthy image is not a user. Someone can pass posture on a machine that is logged in as an account you do not issue. Keep user authentication. Exposure of administrative ports follows the same humility. Pull admin access back to a jump host, then authenticate strongly there.",
      ],
      bullets: [
        "A shared pre-shared key is one identity for many people. Leavers keep it until you change it.",
        "WPA2 and WPA3 protect the radio. They are not guest isolation.",
        "Put guests in their own segment. Do not share addressing with payroll or servers.",
        "NAC checks posture before join. It is not a substitute for user authentication.",
        "Reduce exposed admin ports with a jump host, then require strong authentication.",
        "A passed health check does not authorize every destination behind the port.",
      ],
      terminal: {
        title: "Who joined",
        lines: [
          "One key on a wall card: group secret, not a person.",
          "Current WPA generation: link protection, not isolation.",
          "Guests in the payroll subnet: segmentation never happened.",
          "Disk encrypted, local account unknown: posture passed, user did not.",
          "Admin open on every server: pull it back to a jump host.",
          "Jump host without strong login: you moved the wide door, you did not lock it.",
        ],
      },
      examAngle:
        "When a stem says the wireless suite is current and stops there, look for the missing identity or the missing segment. Currency of the radio protection is not the whole design.",
    },
    {
      id: "availability",
      title: "Keeping the network available",
      paragraphs: [
        "Availability is a security property. A flood of traffic that keeps customers from a public page is a denial-of-service risk even when nothing was stolen. You do not need the method of the flood to choose a management response. Upstream capacity and filtering absorb or shed what the origin cannot. An incident decision names what must stay reachable, what can be degraded, and who may make that call. Shrinking your own link, exposing administration on the overloaded path, or silencing monitors makes the outage harder to survive.",
        "Mail authenticity fails when receivers have no signal they can enforce. SPF lets a domain publish which systems may send for it. DKIM lets a receiver check a signature the domain mail system applied. DMARC is the receiver policy for failures, plus reporting. Together they help receivers detect spoofing of a real domain. They do not stop a lookalike domain that differs by a character. A payment process that trusts a display name will still pay the cousin.",
      ],
      bullets: [
        "A flood is availability. Respond with upstream capacity, filtering, and an incident decision.",
        "Do not chase the flood method on this kind of question. Choose the management control.",
        "Keep admin paths off the saturated public page.",
        "SPF: who may send for the domain. DKIM: a signature receivers can check. DMARC: receiver policy.",
        "Those three address spoofing of a domain you control. They do not confiscate a lookalike name.",
        "Fail a process that pays on a display name or a one-character cousin domain.",
      ],
      terminal: {
        title: "Still reachable",
        lines: [
          "Origin overwhelmed: filter and add capacity upstream.",
          "What stays up, what degrades, who decides: incident call.",
          "Smaller link on purpose: you joined the outage.",
          "Monitors silenced: you will learn from customers.",
          "Mail claims our real domain: SPF, DKIM, DMARC.",
          "Domain is one letter off: that is not what DMARC catches.",
        ],
      },
      examAngle:
        "For a flood, pick capacity, filtering, and a decision. For forged mail from your real domain, pick the trio and remember DMARC tells receivers what to do, while a lookalike name stays a different problem.",
    },
  ],
};

export default guide;
