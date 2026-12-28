const cityRecords = 'https://www.cityofardenhills.org/AgendaCenter/ViewFile';
const januaryPacket = `${cityRecords}/Agenda/_01122026-1396?MOBILE=ON&packet=true`;
const statute = 'https://www.revisor.mn.gov/statutes/cite';
const cityArchive = 'https://miweblink2.metro-inet.us/AHPublic/DocView.aspx';

export const sources = {
  S1: {
    title: 'January 12, 2026 City Council work session packet',
    note: 'City of Arden Hills. The broadband staff memo covers the Gateway application, the proposed permitting workflow and the Woodbury example. Attachment A contains commission counsel’s legal analysis.',
    links: {
      memo: { label: 'January staff memo, pp. 1–2 (PDF)', href: `${januaryPacket}#page=58` },
      providers: { label: 'January staff memo, provider inquiries and Lumen stop-work order, p. 2 (PDF)', href: `${januaryPacket}#page=59` },
      counsel: { label: 'October 29, 2025 Bradley memo, attachment A (PDF)', href: `${januaryPacket}#page=60` },
    },
  },
  S2: {
    title: 'January 12, 2026 City Council work session minutes',
    note: 'City of Arden Hills. Approved February 9. Item 3C records the council discussion and the mayor’s direction to staff.',
    links: {
      minutes: { label: 'January work session minutes, item 3C, pp. 4–5 (PDF)', href: `${cityRecords}/Item/13324?fileID=21850#page=4` },
      fees: { label: 'January work session minutes, fees and competition, p. 5 (PDF)', href: `${cityRecords}/Item/13324?fileID=21850#page=5` },
    },
  },
  S3: {
    title: 'February 9, 2026 City Council packet and executed Resolution 2026-007',
    note: 'City of Arden Hills. Consent item 8K includes the staff recommendation, the unsigned packet copy of Resolution 2026-007 and a sample letter. The sample illustrates the intended process. The approved minutes (S4) document the vote. The executed two-page resolution is filed separately in the city’s public Laserfiche archive as entry 464334. It retains the qualifier on p. 1 and the directive in item 3 on p. 2. The records reviewed here do not show that the sample letter was sent to Gateway.',
    links: {
      memo: { label: 'February staff memo, item 8K (PDF)', href: `${cityRecords}/Item/13336?fileID=21878` },
      resolution: { label: 'Resolution 2026-007, council packet copy (PDF)', href: `${cityRecords}/Item/13336?fileID=21879` },
      signed: { label: 'Signed Resolution 2026-007, Laserfiche entry 464334, pp. 1–2', href: `${cityArchive}?id=464334&dbid=0&repo=ArdenHills` },
      letter: { label: 'Sample permit-deferral letter, attachment B (PDF)', href: `${cityRecords}/Item/13336?fileID=21880` },
      archive: { label: 'Arden Hills official Laserfiche archive', href: 'https://miweblink2.metro-inet.us/ahpublic/Welcome.aspx' },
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
  S11: {
    title: 'November 9, 2026 order granting a temporary injunction in the Blaine case',
    note: 'Gateway Infrastructure, LLC d/b/a Gateway Fiber v. City of Blaine, Minnesota, and North Metro Telecommunications Commission. Anoka County District Court, Tenth Judicial District, case 02-CV-26-7043. In Minnesota Court Records Online (MCRO) Document Search, enter 02-CV-26-7043 and select Find Documents. In the results, open Order-Other filed November 9, 2026, at docket index #37. Index #37 is the 15-page injunction. Index #38 is the separate notice of filing. See pp. 1–4 (¶¶ 1–11) for preliminary facts, pp. 7–8 (¶¶ 20–29) for harms and retained authority, pp. 9–11 (¶¶ 30–41) for legal reasoning, and pp. 14–15 (operative ¶¶ 1–3) for the court’s directives. I could not independently retrieve the signed order from MCRO for this review. The page and paragraph references are to index #37. The signer and any later docket activity remain unverified.',
    links: {
      order: { label: 'MCRO document search for case 02-CV-26-7043, index #37', href: 'https://publicaccess.courts.state.mn.us/DocumentSearch/' },
    },
  },
  S12: {
    title: 'Maple Grove City Council records for Ordinance 26-04',
    note: 'The March 16, 2026 minutes record the 5–0 consent-calendar vote on item R, and the April 6 minutes record approval of those minutes. The staff form lists March 13, but the meeting and vote took place March 16. The ordinance in the packet is unsigned. Its effective date and later code history remain unverified.',
    links: {
      minutes: { label: 'Maple Grove’s March 16 minutes, p. 5 (PDF)', href: 'https://www.maplegrovemn.gov/AgendaCenter/ViewFile/Minutes/_03162026-862#page=5' },
      approval: { label: 'Maple Grove’s April 6 minutes, pp. 2 and 6 (PDF)', href: 'https://www.maplegrovemn.gov/AgendaCenter/ViewFile/Minutes/_04062026-866#page=2' },
      ordinance: { label: 'Ordinance 26-04, packet copy, §§ 28-78 and 28-88 (PDF)', href: 'https://www.maplegrovemn.gov/AgendaCenter/ViewFile/Item/9908?fileID=29031#page=1' },
      staff: { label: 'Maple Grove staff action form for Ordinance 26-04 (PDF)', href: 'https://www.maplegrovemn.gov/AgendaCenter/ViewFile/Item/9908?fileID=29030#page=1' },
    },
  },
  S13: {
    title: 'FCC 26-40, proposed wireline deployment rules',
    note: 'WC Docket 25-253. The FCC adopted the notice June 25, 2026, and released it June 26. The Federal Register published the summary August 7 as a proposed rule at 91 FR 51121–51138.',
    links: {
      proposal: { label: 'FCC 26-40, full proposed rule (PDF)', href: 'https://docs.fcc.gov/public/attachments/FCC-26-40A1.pdf' },
      notice: { label: 'August 7 Federal Register summary of FCC 26-40', href: 'https://www.govinfo.gov/content/pkg/FR-2026-08-07/html/2026-16196.htm' },
    },
  },
  S14: {
    title: 'November 30, 2015 Arden Hills staff memorandum on the CenturyLink cable franchise',
    note: 'Consent item 6J. Pages 3–4 describe the existing phone and internet network, the proposed cable buildout and its market threshold, and the negotiated 5% franchise fee.',
    links: {
      memo: { label: 'November 30, 2015 CenturyLink staff memo, pp. 3–4 (PDF)', href: 'https://cityofardenhills.org/AgendaCenter/ViewFile/Item/2316?fileID=4216#page=3' },
      peg: { label: '2015 CenturyLink staff memo, PEG fee and Comcast comparison, p. 5 (PDF)', href: 'https://cityofardenhills.org/AgendaCenter/ViewFile/Item/2316?fileID=4216#page=5' },
    },
  },
  S15: {
    title: 'November 30, 2015 CenturyLink vote and March 2016 city newsletter',
    note: 'The approved minutes record the vote (3–0) and discuss the company’s existing internet service. The city’s March 2016 newsletter describes CenturyLink adding video to its existing phone and internet offerings. The city archive carries the March issue as entry 342472.',
    links: {
      minutes: { label: 'Approved November 30, 2015 minutes, pp. 4–5, Laserfiche entry 340907', href: `${cityArchive}?id=340907&dbid=0&repo=ArdenHills` },
      newsletter: { label: 'March 2016 Arden Hills Notes, p. 4, Laserfiche entry 342472', href: `${cityArchive}?id=342472&dbid=0&repo=ArdenHills` },
    },
  },
  S16: {
    title: 'CenturyLink cable ordinance 2015-008, packet text and signed copy',
    note: 'The proposed cable television ordinance defines the gross revenue base and allocation for discounted bundles in § 1.2(m) and the franchise fee in § 8.3(a). The signed archive copy confirms adoption on November 30 and provider acceptance dated December 16, 2015 (printed p. 36, viewer p. 40). The signed text also provides for a 5% franchise fee in § 8.3(a). Later changes, termination and current applicability are unverified.',
    links: {
      revenue: { label: 'Ordinance 2015-008 packet copy, revenue definition, printed pp. 3–4 (PDF)', href: `${cityRecords}/Item/2184?fileID=4108#page=7` },
      fee: { label: 'Ordinance 2015-008 packet copy, franchise fee, printed p. 22 (PDF)', href: `${cityRecords}/Item/2184?fileID=4108#page=26` },
      signed: { label: 'Signed CenturyLink ordinance, Laserfiche entry 340921, signature page 40', href: `${cityArchive}?id=340921&dbid=0&repo=ArdenHills` },
      construction: { label: 'Ordinance 2015-008 packet copy, permits and restoration, § 3 (PDF)', href: `${cityRecords}/Item/2184?fileID=4108#page=15` },
    },
  },
  S17: {
    title: 'FCC Minnesota fiber-to-the-premises availability data',
    note: 'Broadband Data Collection, June 30, 2026 snapshot, December 22, 2026 file revision. The map uses the Minnesota fiber availability download. Its accompanying CSV contains deduplicated counts by H3 cell.',
    links: {
      download: { label: 'FCC National Broadband Map data downloads', href: 'https://broadbandmap.fcc.gov/data-download' },
      filing: { label: 'FCC notice for the June 30, 2026 reporting period (PDF)', href: 'https://docs.fcc.gov/public/attachments/DA-26-630A1.pdf#page=1' },
      availability: { label: 'FCC fixed availability data overview', href: 'https://help.bdc.fcc.gov/hc/en-us/articles/5290946484763-Fixed-Broadband-Availability-Data-Overview' },
    },
  },
  S18: {
    title: 'Official map geometry and land-use context',
    note: 'The MnGeo boundary defines the full city outline. MetroGIS supplies road centerlines and DNR supplies selected water reference features. The city ownership map supports the Army Training Site and Rice Creek Commons markers.',
    links: {
      boundaries: { label: 'MnGeo municipal boundary service', href: 'https://feat.gisdata.mn.gov/arcgis/rest/services/MnGeo/CTU/MapServer' },
      roads: { label: 'MetroGIS road centerline service', href: 'https://arcgis.metc.state.mn.us/data2/rest/services/transportation/Road_Centerlines/FeatureServer/0' },
      water: { label: 'Minnesota DNR Public Waters Inventory', href: 'https://www.dnr.state.mn.us/waters/watermgmt_section/pwi/maps.html' },
      land: { label: 'Arden Hills ownership map of the former ammunition plant site', href: 'https://www.cityofardenhills.org/ImageRepository/Document?documentId=7224' },
      redevelopment: { label: 'City overview of Rice Creek Commons redevelopment', href: 'https://www.cityofardenhills.org/172/TCAAP-Redevelopment' },
    },
  },
  S19: {
    title: 'Shoreview fiber construction updates',
    note: 'Shoreview’s project pages, checked December 27, 2026, describe private right-of-way or easement installation as ongoing. They do not identify when individual addresses can order service or which portions were installed after June 30.',
    links: {
      gateway: { label: 'Shoreview’s Gateway Fiber construction page', href: 'https://www.shoreviewmn.gov/Services/Public-works-projects/Gateway-Fiber' },
      att: { label: 'Shoreview’s Forged Fiber–AT&T construction page', href: 'https://www.shoreviewmn.gov/Services/Public-works-projects/ATT-Fiber' },
    },
  },
  S20: {
    title: 'Arden Hills right-of-way code, permit application and 2026 fee schedule',
    note: 'City Code § 360 sets out registration, permits, fees and restoration for work in the city’s public rights-of-way. The published fee schedule lists general rates. Applicant-level permits and actual payments are separate records.',
    links: {
      code: { label: 'City Code § 360.08, permit requirement', href: 'https://codelibrary.amlegal.com/codes/ardenhills/latest/ardenhills_mn/0-0-0-770' },
      application: { label: 'City right-of-way permit application, work and facility types, p. 2 (PDF)', href: 'https://www.cityofardenhills.org/DocumentCenter/View/1836/Right-of-Way-Permit-PDF?bidId=#page=2' },
      fees: { label: 'Published 2026 fee schedule, public works and excavation fees, p. 7 (PDF)', href: 'https://www.cityofardenhills.org/DocumentCenter/View/8/2026-Fee-Schedule-PDF?bidId=#page=7' },
    },
  },
  S21: {
    title: 'Comcast cable franchise renewal and extension records',
    note: 'The 2017 staff summary describes the cable terms. The June 23, 2025 council voted 3–0 to adopt Ordinance 2025-002. The packet text provides for extension through June 30, 2032 subject to Comcast’s written acceptance. The archive copy has the city signatures and a June 26, 2025 publication notation. Comcast’s signature and date lines are blank in that copy. A separate written acceptance and the 2018 commitments letter remain unverified.',
    links: {
      terms: { label: '2017 Comcast cable franchise staff summary, pp. 1–3 (PDF)', href: `${cityRecords}/Item/12594?fileID=20997#page=1` },
      extension: { label: 'Ordinance 2025-002, extension packet text (PDF)', href: 'https://www.cityofardenhills.org/DocumentCenter/View/6585#page=1' },
      adopted: { label: 'City-signed Comcast extension ordinance, Laserfiche entry 455941, pp. 1–2', href: `${cityArchive}?id=455941&dbid=0&repo=ArdenHills` },
      vote: { label: 'June 23, 2025 council minutes, extension vote, p. 5 (PDF)', href: `${cityRecords}/Item/12755?fileID=21119#page=5` },
    },
  },
  S22: {
    title: 'Lumen and AT&T announcements on the consumer fiber sale',
    note: 'The February 2, 2026 announcements describe the closing of the consumer fiber transaction, including Quantum Fiber. They give the scope of the transaction and leave Arden Hills permit-holder identity and any assignment of local agreements unverified.',
    links: {
      lumen: { label: 'Lumen’s February 2 closing announcement', href: 'https://ir.lumen.com/news/news-details/2026/Lumen-Completes-Sale-of-Consumer-Fiber-to-the-Home-Business-to-ATT/default.aspx' },
      att: { label: 'AT&T’s February 2 closing announcement', href: 'https://about.att.com/story/2026/att-lumen-deal-close.html' },
    },
  },
  S23: {
    title: 'FCC public notice and docket records for the Maple Grove petition',
    note: 'DA 26-689, released July 8, 2026, p. 1 and n. 2. The notice also covers an unrelated Ohio petition in WC Docket 26-167. The notice lists the wrong year for Gateway’s filing in footnote 2. The FCC filing record gives June 17, 2026. The docket lists Maple Grove and its commission’s August 24 response and September 22 reply, and Gateway’s November 25 filing. The filing index establishes receipt, while the filings themselves are needed to verify what the parties said.',
    links: {
      notice: { label: 'FCC public notice DA 26-689, p. 1 (PDF)', href: 'https://docs.fcc.gov/public/attachments/DA-26-689A1.pdf#page=1' },
      petition: { label: 'FCC filing record for Gateway’s June 17 petition, 26109834869', href: 'https://www.fcc.gov/ecfs/filing/26109834869' },
      response: { label: 'FCC filing record for Maple Grove’s August 24 response, 26110072849', href: 'https://www.fcc.gov/ecfs/filing/26110072849' },
      reply: { label: 'FCC filing record for Maple Grove’s September 22 reply, 26110077737', href: 'https://www.fcc.gov/ecfs/filing/26110077737' },
      november: { label: 'FCC filing record for Gateway’s November 25 filing, 26110085373', href: 'https://www.fcc.gov/ecfs/filing/26110085373' },
    },
  },
  S24: {
    title: 'WH Link, LLC v. City of Otsego, 664 N.W.2d 390 (Minn. App. 2003)',
    note: 'Minnesota Court of Appeals, C7-02-2062, July 1, 2003. The court affirmed the city’s authority to require a franchise and a service-area condition for WH Link’s proposed television programming. See Facts for the existing telephone and internet service, part I for the cable franchise requirement, and part II.B for the service-area condition. The commission lawyer cited the case in the October 29 memo (S1).',
    links: {
      opinion: { label: 'Minnesota Court of Appeals opinion in WH Link v. Otsego', href: 'https://law.justia.com/cases/minnesota/court-of-appeals/2003/op022062-0701.html' },
    },
  },
  S25: {
    title: 'Minnesota Equal Access to Broadband Act, SF 2045 and HF 974',
    note: '94th Legislature. As introduced, SF 2045 § 5, p. 3, would expressly authorize broadband franchise requirements and fees. Section 7, p. 5, would expressly exclude broadband-only providers from the telecommunications right-of-way user definition. Section 10, p. 9, would remove the franchise and right-of-way payment prohibition for qualifying users. The Senate committee log shows the bill was laid over March 21, 2025, for possible inclusion in an omnibus bill. The bill histories show no enactment of SF 2045 or HF 974.',
    links: {
      bill: { label: 'SF 2045 as introduced, § 5, p. 3', href: 'https://www.revisor.mn.gov/bills/94/2025/0/SF/2045/versions/0/#pl.3.16' },
      definition: { label: 'SF 2045 as introduced, § 7, p. 5', href: 'https://www.revisor.mn.gov/bills/94/2025/0/SF/2045/versions/0/#pl.5.6' },
      prohibition: { label: 'SF 2045 as introduced, § 10, p. 9', href: 'https://www.revisor.mn.gov/bills/94/2025/0/SF/2045/versions/0/#pl.9.1' },
      senate: { label: 'SF 2045 Senate bill history', href: 'https://www.revisor.mn.gov/bills/94/2025/0/SF/2045/' },
      house: { label: 'HF 974 House companion and bill history', href: 'https://www.revisor.mn.gov/bills/94/2025/0/HF/974/' },
      committee: { label: 'Senate committee bill log, March 21, 2025 entry, p. 13 (PDF)', href: 'https://www.lrl.mn.gov/archive/minutes/senate/2025/ag/Ag_2025_Bill-Log.pdf#page=13' },
      statute: { label: 'Current Minnesota Statutes § 116J.399', href: 'https://www.revisor.mn.gov/statutes/cite/116J.399' },
    },
  },
};
