const cityRecords = 'https://www.cityofardenhills.org/AgendaCenter/ViewFile';
const januaryPacket = `${cityRecords}/Agenda/_01122026-1396?MOBILE=ON&packet=true`;
const statute = 'https://www.revisor.mn.gov/statutes/cite';

export const sources = {
  S1: {
    title: 'January 12, 2026 City Council work session packet',
    note: 'City of Arden Hills. The broadband staff memo covers the Gateway application, the proposed permitting workflow and the Woodbury example. Attachment A contains commission counsel’s legal analysis.',
    links: {
      memo: { label: 'January staff memo, pp. 1–2 (PDF)', href: `${januaryPacket}#page=58` },
      counsel: { label: 'October 29, 2025 Bradley memo, attachment A (PDF)', href: `${januaryPacket}#page=60` },
    },
  },
  S2: {
    title: 'January 12, 2026 City Council work session minutes',
    note: 'City of Arden Hills. Approved February 9. Item 3C records the council discussion and the mayor’s direction to staff.',
    links: {
      minutes: { label: 'January work session minutes, item 3C, pp. 4–5 (PDF)', href: `${cityRecords}/Item/13324?fileID=21850#page=4` },
    },
  },
  S3: {
    title: 'February 9, 2026 City Council agenda materials',
    note: 'City of Arden Hills. Consent item 8K includes the staff recommendation, the unsigned packet copy of Resolution 2026-007 and a sample letter. The sample illustrates the intended process. It does not establish that a letter was sent to Gateway.',
    links: {
      memo: { label: 'February staff memo, item 8K (PDF)', href: `${cityRecords}/Item/13336?fileID=21878` },
      resolution: { label: 'Resolution 2026-007, council packet copy (PDF)', href: `${cityRecords}/Item/13336?fileID=21879` },
      letter: { label: 'Sample permit-deferral letter, attachment B (PDF)', href: `${cityRecords}/Item/13336?fileID=21880` },
    },
  },
  S4: {
    title: 'February 9, 2026 approved City Council minutes',
    note: 'City of Arden Hills. Approved March 9. Page 5 lists Resolution 2026-007 as item 8K. Page 6 records the consent-calendar vote.',
    links: {
      minutes: { label: 'February council minutes, pp. 5–6 (PDF)', href: `${cityRecords}/Item/13382?fileID=21952#page=5` },
    },
  },
  S5: {
    title: 'April 13, 2026 approved City Council minutes',
    note: 'City of Arden Hills. Approved May 11. The pavement project discussion includes a question about coordinating Gateway’s installation with road work.',
    links: {
      minutes: { label: 'April council minutes, p. 7 (PDF)', href: `${cityRecords}/Minutes/_04132026-1417#page=7` },
    },
  },
  S6: {
    title: 'July 13, 2026 approved City Council work session minutes',
    note: 'City of Arden Hills. Approved August 24. Item 3A records the franchising discussion. Page 4 covers the existing cable fees and the rough broadband revenue estimate.',
    links: {
      minutes: { label: 'July work session minutes, item 3A, pp. 2–5 (PDF)', href: `${cityRecords}/Item/13883?fileID=22763#page=2` },
      revenue: { label: 'July work session minutes, fee discussion, p. 4 (PDF)', href: `${cityRecords}/Item/13883?fileID=22763#page=4` },
    },
  },
  S7: {
    title: 'Minnesota statutes on rights-of-way and cable systems',
    note: 'Minnesota Revisor of Statutes. Read the right-of-way definitions and limits on local authority alongside the separate cable communications provisions.',
    links: {
      definitions: { label: 'Minn. Stat. § 237.162, right-of-way definitions', href: `${statute}/237.162` },
      permits: { label: 'Minn. Stat. § 237.163, local right-of-way authority', href: `${statute}/237.163` },
      cable: { label: 'Minn. Stat. § 238.02, cable communications definitions', href: `${statute}/238.02` },
    },
  },
  S8: {
    title: 'NineNorth’s description of commission governance',
    note: 'Official description of the nine-city commission and the North Suburban Access Corporation, which operates as NineNorth.',
    links: {
      governance: { label: 'NineNorth’s NSCC and NSAC governance page', href: 'https://ninenorth.org/about-ctv/nscc-governance/' },
    },
  },
  S9: {
    title: 'Gateway Fiber’s Minnesota petition',
    note: 'Provider advocacy. The petition states Gateway’s position on applying cable rules to internet-only fiber and gives no verified disposition for its Arden Hills application.',
    links: {
      petition: { label: 'Gateway Fiber’s Minnesota petition', href: 'https://www.gatewayfiber.com/mn-petition' },
    },
  },
  S10: {
    title: 'Bradley Werner’s May 12, 2026 statement',
    note: 'Counsel’s public argument on behalf of other local governments in a related federal proceeding. It gives those parties’ legal position.',
    links: {
      statement: { label: 'Bradley Werner’s statement in the related federal dispute', href: 'https://bradleywerner.com/2026/05/12/local-governments-stand-up-to-unsupported-claims/' },
    },
  },
};
