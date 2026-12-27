export type Status = "dormant" | "evidence" | "nuisance" | "closed" | "suspicious" | "disclosed" | "destroyed" | "missing";

export type RingId =
  | "open"
  | "reply"
  | "chase"
  | "review"
  | "complaint"
  | "regulator"
  | "democratic"
  | "forum";

export type Kind = "authority" | "private" | "political";

export type Cell = {
  status: Status;
  title: string;
  detail: string;
  date?: string;
  ref?: string;
  correspondent?: string;
  url?: string;
};

export type Ring = {
  id: RingId;
  name: string;
  short: string;
  blurb: string;
};

export type Party = {
  id: string;
  name: string;
  short: string;
  kind: Kind;
  remit: string;
  cells: Partial<Record<RingId, Cell>>;
};

/** Outside first. Each step inward is the next route that has to be used up. */
export const rings: Ring[] = [
  {
    id: "open",
    name: "Opening enquiry",
    short: "Enquiry",
    blurb: "The first FOI, EIR, subject-access or archive request.",
  },
  {
    id: "reply",
    name: "Substantive reply",
    short: "Reply",
    blurb: "What they actually sent back: a record, a refusal, or a holding note.",
  },
  {
    id: "chase",
    name: "Clarification and chase",
    short: "Chase",
    blurb: "Missing schedules, scope fights, and refinements.",
  },
  {
    id: "review",
    name: "Internal review",
    short: "Review",
    blurb: "The authority reconsidering its own response.",
  },
  {
    id: "complaint",
    name: "Formal complaint",
    short: "Complaint",
    blurb: "Their complaints procedure, a stage-two decision, or a chief inspector.",
  },
  {
    id: "regulator",
    name: "Independent regulator",
    short: "Regulator",
    blurb: "The ICO, or the Independent Complaints Reviewer for Land Registry.",
  },
  {
    id: "democratic",
    name: "Democratic pressure",
    short: "Democratic",
    blurb: "MP, scrutiny, the council chamber, or the Public Services Ombudsman for Wales.",
  },
  {
    id: "forum",
    name: "Tribunal or court",
    short: "Tribunal",
    blurb: "First-tier Tribunal, Upper Tribunal, or a court order for the record.",
  },
];

export const statusMeta: Record<
  Status,
  { label: string; hint: string; swatch: string }
> = {
  dormant: {
    label: "Dormant",
    hint: "Waiting, or this step has not been taken",
    swatch: "var(--color-dormant)",
  },
  evidence: {
    label: "Evidence in",
    hint: "A record or a locate-result came back",
    swatch: "var(--color-evidence)",
  },
  nuisance: {
    label: "Complex / disputed",
    hint: "The response or process requires clarification or is disputed",
    swatch: "var(--color-nuisance)",
  },
  closed: {
    label: "Nothing further",
    hint: "They say there is no more they can do",
    swatch: "var(--color-closed)",
  },
  suspicious: {
    label: "Handling disputed",
    hint: "A specific handling decision is challenged; this label is not a finding of misconduct",
    swatch: "var(--color-suspicious)",
  },
  disclosed: {
    label: "Previously concealed → disclosed",
    hint: "Black records the family's position that the material was concealed over the preceding 38 years and is now brought into public view. The disclosure chronology is recorded; who was responsible, why it was unavailable, and whether a particular actor intentionally concealed it remain matters for evidence.",
    swatch: "var(--color-disclosed)",
  },
  destroyed: {
    label: "Destroyed",
    hint: "Use only where a destruction or disposal record, or other reliable evidence, supports permanent loss. A failed search alone is not proof of destruction.",
    swatch: "var(--color-destroyed)",
  },
  missing: {
    label: "Missing / not located",
    hint: "Not located in documented searches to date. This does not prove the item never existed or was destroyed.",
    swatch: "var(--color-missing)",
  },
};

/** Wiki correspondence / evidence page. Prefer a specific slug + anchor when available. */
const w = (slug?: string, anchor?: string) => {
  const base = "https://greathousefarmwiki.wordpress.com";
  if (!slug) return base;
  const path = slug.startsWith("/") ? slug : `/${slug}`;
  return anchor ? `${base}${path}#${anchor}` : `${base}${path}`;
};

export const parties: Party[] = [
  {
    id: "llandough",
    name: "Llandough Community Council",
    short: "Llandough",
    kind: "authority",
    remit: "Clerk Paul Egan. Local minutes, VG41, the 1982 Penarth transfer, public participation and dissolution preservation.",
    cells: {
      open: {
        status: "closed",
        title: "Chair: nothing more to add",
        date: "20 Sep 2026",
        correspondent: "Dr Mo Misra, Chair",
        ref: "Email to the Chair, then restated 21 Sep",
        url: w(),
        detail:
          "On 20 September 2026 the Chair wrote that clerk Paul Egan had already directed you to all the information the Council holds, and that “We have nothing more to add.” Your 21 September email answered that this is not a refusal notice. It asked whether anything is held after the 2002 deposit to Glamorgan Archives: post-2002 minutes and files on Great House Farm (Tŷ Mawr) / Church View Close, village green VG41 and the verge; photographs; and what came across from Penarth Town Council in 1982. You recorded the Clerk’s 14 June 2026 statement that minute books from 1982 were deposited with Glamorgan Archives in 2002.",
      },
      reply: {
        status: "suspicious",
        title: "Section 12 refusal — estimate disputed",
        date: "11 Oct 2026",
        correspondent: "Paul R. Egan, Clerk",
        ref: "FOIA s.12 — reply to the 21 Sep request",
        url: w(),
        detail:
          "Paul Egan refused under section 12. At £25 an hour, £450 represents 18 hours. The letter estimated 224 sets of minutes, said about 20 minutes to read and 10 minutes to assess each, but stated “over 2240 minutes” (about 37 hours). 224 × 30 minutes is 6,720 minutes (112 hours), while 2,240 minutes is 10 minutes per set. The request asked whether post-2002 records were held; it did not ask for a full reading of fourteen years of minutes. The Clerk suggested narrowing the period.",
      },
      chase: {
        status: "evidence",
        title: "VG41 file identified; inspection and status clarification outstanding",
        date: "11 Nov–13 Dec 2026",
        correspondent: "Paul Egan, Clerk",
        ref: "VG41 file, approximately 500 items, 1983–1987; 20 Oct narrowing; 13 Dec chase",
        url: w(),
        detail:
          "On 11 November 2026 the Clerk identified a VG41 file of around 500 items covering 1983–1987, including photographs and maps, and offered copying for about £100 plus postage. You did not accept the charge and sought inspection and an itemised basis. Your 13 December chase sought decisions on outstanding matters. In the 26 December supplement you asked the Council to confirm item by item what it treats as live, withdrawn or closed, accounting for the 19 November withdrawal, the limited 23 November revocation for the WhatDoTheyKnow request, the contradictory 1 December wording and the 13 December chase. The separate 13 October request and SAR remain withdrawn. A 26 December HubSpot catalogue check records 69/69 Llandough Community Council catalogue entries and 401/401 Llandough entries reviewed; it found no hit for the title instrument or 1982 transfer in the Kissed Frogs page. The VG41 term could not be read fully, so the catalogue check does not establish that the VG41 material or any instrument is absent. The 10 December minutes and policy are new catalogue leads, and their catalogue entry is not yet verified.",
      },
      review: {
        status: "suspicious",
        title: "Internal review upheld the section 12 refusal",
        date: "6 Nov 2026",
        correspondent: "Dr Mo Misra and Councillor King",
        ref: "Internal review of 11 Oct 2026 section 12 refusal",
        url: w(),
        detail:
          "The 6 November 2026 internal review upheld the refusal, using different figures: 15 hours for 16 years of signed minutes plus more than 3 hours for committee minutes. The review costed minutes only. It did not reconcile the three request elements, photographs and images, the 1982 transfer, indexes or correspondence, nor the VG41 file later identified on 11 November. The Environmental Information Regulations 2004 were not addressed in the correspondence described in the 26 December complaint. The review was co-conducted by the Chair and Councillor King; the subsequent complaint asks for an independent investigator.",
      },
      complaint: {
        status: "evidence",
        title: "Formal complaint and supplement sent",
        date: "26 Dec 2026",
        correspondent: "To Paul Egan; copied to Dr Mo Misra",
        ref: "17:49 GMT complaint; 17:56 GMT supplement",
        url: "https://mail.google.com/mail/?authuser=hywelapbuckler@gmail.com#all/thread-f:1885661959253508034",
        detail:
          "Two messages were sent on 26 December 2026: a formal complaint about the Council’s 10 December habitual, vexatious and repeated requests policy/resolution and the Clerk’s 21 December blanket correspondence bar, followed by a supplement. The supplement expressly requests an independent investigator because the Chair co-conducted the 6 November review and the Clerk’s handling is complained of. It also asks for item-by-item confirmation of live, withdrawn or closed requests. The complaint seeks the 10 December agenda, report, approved policy, minutes, resolution, votes and declarations; request-specific FOI/EIR decisions; VG41 inspection or an itemised lawful charge basis; preservation and successor-transfer assurances; and explanations of meeting participation and private-session decisions. A broader complaint to Dr Misra remains a separate unsent draft; the sent complaint says mediation through Councillor Chris Franks remains the preferred route.",
      },
      democratic: {
        status: "suspicious",
        title: "10 December policy; 21 December blanket correspondence bar",
        date: "10–21 Dec 2026",
        correspondent: "Llandough Community Council; Paul Egan, Clerk",
        ref: "Council meeting 10 Dec; Clerk email 21 Dec at 06:30",
        url: w(),
        detail:
          "The Clerk reported on 21 December that the Council meeting of 10 December approved a habitual, vexatious and repeated requests policy and resolved not to respond to any further correspondence from you, directing you to the ICO. The 26 December complaint challenges this as a person-wide bar rather than request-specific decisions, and seeks the agenda, report, approved policy, minutes, exact resolution, proposers, votes, declarations of interest and the roles of officers and councillors. This entry records the reported decision and the complaint; it does not determine whether the policy or its application was lawful.",
      },
    },
  },
  {
    id: "vale-foi",
    name: "Vale of Glamorgan Council — FOI",
    short: "Vale FOI",
    kind: "authority",
    remit: "Planning register, land charges, conditions, Church View Close and related information-rights requests.",
    cells: {
      open: {
        status: "dormant",
        title: "Request logged as 00211557",
        date: "28 Sep 2026",
        correspondent: "Information Governance, FOI Unit",
        ref: "00211557, and 00210772, 00211463, 00211483, 00211484",
        url: w(),
        detail:
          "The FOI unit acknowledged on 30 September that a request received on 28 September, reference 00211557, is being considered under FOIA and the EIR. Subject: Great House Farm / Church View Close — section 52 and land charges, the planning register, environmental-assessment screening, the condition 16–18 chain, and 92/00671/RES. The later chase also names earlier requests 00210772, 00211463, 00211483 and 00211484. A separate WDTK request, 2020/01590/HYB / Vale 00212103, is tracked below under review and regulator rather than being conflated with 00211557.",
      },
      reply: {
        status: "evidence",
        title: "Partial disclosures already in hand",
        date: "Before 10 Oct 2026",
        correspondent: "FOI Unit",
        ref: "Great House / Tŷ Mawr / Church View Close",
        url: w(),
        detail:
          "On 10 October you recorded that partial disclosures had already been made on Great House Farm / Tŷ Mawr / Church View Close. The 28 September acknowledgement promised an answer within 20 working days unless information was not held or withheld.",
      },
      chase: {
        status: "missing",
        title: "Appendices C, D and E still outstanding",
        date: "10 Oct 2026",
        correspondent: "To FoiUnit@valeofglamorgan.gov.uk",
        ref: "Formal chase of 00211557 and earlier requests",
        url: w(),
        detail:
          "The 10 October email formally chased three missing planning appendices, C, D and E. Partial disclosures were received, but the file remained incomplete on the evidence then recorded. This is a missing-disclosure status, not a finding that the appendices were destroyed.",
      },
      review: {
        status: "suspicious",
        title: "WDTK 2020/01590/HYB / Vale 00212103 — review deadline passed",
        date: "21 Aug–17 Nov 2026",
        correspondent: "Vale of Glamorgan Council",
        ref: "2020/01590/HYB; Vale 00212103",
        url: w(),
        detail:
          "A separate Vale information-rights track began on 21 August 2026 under WhatDoTheyKnow reference 2020/01590/HYB and Council reference 00212103. The internal-review deadline expired on 17 November 2026. Do not merge this request with 00211557 or assume that expiry itself is an outcome. The outer follow-up date recorded for this track is 18 January 2027.",
      },
      regulator: {
        status: "evidence",
        title: "ICO escalation submitted",
        date: "16 Dec 2026",
        correspondent: "Information Commissioner's Office",
        ref: "Complaint concerning WDTK 2020/01590/HYB / Vale 00212103",
        url: w(),
        detail:
          "An ICO escalation concerning the separate 00212103 / WDTK 2020/01590/HYB track was filed on 16 December 2026. No ICO case reference or outcome is added here because one has not been verified in the source material used for this update. The 18 January 2027 outer follow-up date remains outstanding.",
      },
    },
  },
  {
    id: "vale-scrutiny",
    name: "Vale of Glamorgan — Scrutiny",
    short: "Scrutiny",
    kind: "authority",
    remit: "Task and Finish on the Council-held record.",
    cells: {
      open: {
        status: "dormant",
        title: "Task and Finish suggestion",
        date: "10 Oct 2026",
        correspondent: "Democratic Services",
        ref: "Scrutiny topic — not a new FOI",
        url: w(),
        detail:
          "You asked Democratic Services for a Scrutiny topic suggestion and a Task and Finish review of the Council-held planning, heritage and public-authority record for Great House Farm / Tŷ Mawr / Church View Close. The FOI unit was copied for information only. You pointed them at greathousefarmwiki.wordpress.com.",
      },
      reply: {
        status: "closed",
        title: "Unable to consider the request",
        date: "11 Oct 2026",
        correspondent: "James Langridge-Thomas",
        ref: "Democratic Services refusal",
        url: w(),
        detail:
          "James Langridge-Thomas replied the next day that Scrutiny will be unable to consider it. His reasons: Task and Finish is for strategic, county-wide policy, not one historical site; Scrutiny should not review evidence of individual historical decisions, particularly planning; and because concerns are already with Welsh Government, Cadw, MSs and MPs, another layer of stakeholders would not be appropriate.",
      },
    },
  },
  {
    id: "swp",
    name: "South Wales Police",
    short: "SW Police",
    kind: "authority",
    remit: "Operational records, November–December 1988.",
    cells: {
      open: {
        status: "dormant",
        title: "FOI 1264/26 on the clock",
        date: "10 Oct 2026",
        correspondent: "Owen, Information Rights",
        ref: "1264/26 — deadline 9 Nov 2026",
        url: w(),
        detail:
          "You asked for non-personal operational records on Great House Farm / Tŷ Mawr, Llandough, for November–December 1988, excluding personal data. On 12 October Owen confirmed FOI 1264/26 and a 20-working-day deadline of 9 November 2026. Until that date this request is dormant, not refused.",
      },
      reply: {
        status: "nuisance",
        title: "FOI 1040/26 answered by attachment",
        date: "29 Sep 2026",
        correspondent: "Freedom of Information",
        ref: "1040/26",
        detail:
          "On 29 September the force wrote that FOI 1040/26 had been considered and that the response was attached. The attachment is not extracted in this chart, so the slice is marked complicated rather than evidence. An earlier request, 719/26, is in internal review rather than closed.",
      },
      review: {
        status: "dormant",
        title: "Internal review 1188/26 opened",
        date: "29 Sep 2026",
        correspondent: "FOI review team",
        ref: "1188/26 of FOI 719/26",
        detail:
          "On 29 September the force confirmed that your email of 27 September, asking for an internal review of FOI 719/26, had been passed to the FOI review team as 1188/26. No outcome is in the mailbox sample.",
      },
    },
  },
  {
    id: "glamorgan",
    name: "Glamorgan Archives",
    short: "Glamorgan",
    kind: "authority",
    remit: "Parish, vestry, tithe, and the 2002 minute deposit.",
    cells: {
      open: {
        status: "dormant",
        title: "Location request, not a viewing",
        date: "10 Oct 2026",
        correspondent: "glamro@cardiff.gov.uk",
        ref: "Llandough-juxta-Penarth, not Cowbridge",
        url: w(),
        detail:
          "You asked only for a location: parish, vestry and tithe records for Great House / Tŷ Mawr, Llandough-juxta-Penarth, and you said you were not booking a screen room. The clerk’s 14 June position, as you recorded it on 21 September, was that the community minute books from 1982 were deposited here in 2002. No reply from the archives is in the sample.",
      },
    },
  },
  {
    id: "cardiff-reg",
    name: "Cardiff Register Office",
    short: "Registrars",
    kind: "authority",
    remit: "Death registration of Mary Doreen Williams.",
    cells: {
      open: {
        status: "dormant",
        title: "Passed across from the Vale",
        date: "10 Oct 2026",
        correspondent: "Karen Denham, Registrars",
        ref: "Mary Doreen Williams",
        url: w(),
        detail:
          "The Vale of Glamorgan Registration Service told you on 30 September 2026 they could not find a death record for Mary Doreen Williams in the Vale, and the search was passed to Cardiff. You wrote to Karen Denham on 10 October.",
      },
      reply: {
        status: "closed",
        title: "Cardiff does not hold the entry",
        date: "12 Oct 2026",
        correspondent: "Karen Denham",
        ref: "FreeBMD indexes searched",
        url: w(),
        detail:
          "On 12 October Karen Denham wrote that Cardiff Register Office does not hold the registration of death for Mary Doreen Williams, and that the indexes searched included FreeBMD. You replied the same day: “Yes, please pass on.”",
      },
      chase: {
        status: "dormant",
        title: "Asked to pass it on",
        date: "12 Oct 2026",
        correspondent: "You to Karen Denham",
        url: w(),
        detail:
          "You agreed that the search should be passed onward. Where it goes next is not yet in the mailbox.",
      },
    },
  },
  {
    id: "museum",
    name: "Amgueddfa Cymru — Museum Wales",
    short: "Museum",
    kind: "authority",
    remit: "Archaeological records. FOI 2026-024, 032 and 036.",
    cells: {
      open: {
        status: "dormant",
        title: "Three requests on the farm",
        date: "2026",
        correspondent: "FOI Team",
        ref: "FOI 2026-024, 2026-032, 2026-036",
        url: w(),
        detail:
          "The museum has been answering a run of requests on Great House Farm / Tŷ Mawr / Llandough Farm and Church Farm. The live references in the October mail are FOI 2026-024, 2026-032 and 2026-036.",
      },
      reply: {
        status: "evidence",
        title: "Records disclosed, including MS 3360/3",
        date: "22 Sep and 5 Oct 2026",
        correspondent: "FOI Team",
        ref: "2026-032 and 2026-036",
        url: w(),
        detail:
          "You hold disclosures under FOI 2026-032 (22 September) and 2026-036 (5 October). The 5 October letter added records, including Ref 13.2 (a waterwheel) and a page of MS 3360/3. On 12 October the museum wrote that the Church Farm records referred to in the August searches have since been provided, and that “No records remain withheld.”",
      },
      chase: {
        status: "closed",
        title: "No separate note of what was excluded",
        date: "12 Oct 2026",
        correspondent: "FOI Team",
        ref: "Item 7 — recorded basis for “not in scope”",
        url: w(),
        detail:
          "On 25 August the museum said searches had found records of other archaeological discoveries at Great House Farm and Church Farm, treated as not in scope. You asked for the recorded basis (item 7). On 7, 8 and 12 October they repeated that Amgueddfa Cymru does not hold a separate search log, file note or other document of that assessment. Staff, they say, decided those records were not the alleged discovery of a soldier, horse remains and armour. They say nothing remains withheld. That is their “no more” on the schedule itself.",
      },
      review: {
        status: "nuisance",
        title: "Review of 2026-024 did not produce the basis",
        date: "10 Oct 2026",
        correspondent: "FOI Team",
        ref: "Internal review of 2026-024",
        url: w(),
        detail:
          "Your 10 October email asks that the missing recorded basis be treated as information that should have come out under the internal review of FOI 2026-024. The review is already part of the history, and it did not produce a written rationale. The fight is now about a document they say was never created.",
      },
    },
  },
  {
    id: "nlw",
    name: "National Library of Wales",
    short: "NLW",
    kind: "authority",
    remit: "Bute Estate series and the enquiries desk.",
    cells: {
      open: {
        status: "dormant",
        title: "FOI/2026/09 and a LibAnswers enquiry",
        date: "10 Oct 2026",
        correspondent: "NLW enquiries",
        ref: "FOI/2026/09",
        url: w(),
        detail:
          "A LibAnswers submission was acknowledged on 10 October. The FOI file is FOI/2026/09, already through internal review by the time of that note.",
      },
      reply: {
        status: "evidence",
        title: "Bute Estate series searched",
        date: "Before 10 Oct 2026",
        correspondent: "NLW FOI",
        ref: "D153 and D205",
        url: w(),
        detail:
          "You thanked them for searches of the Bute Estate series, including D153 and D205. Those searches are evidence in, whether or not a further box turns up.",
      },
      chase: {
        status: "dormant",
        title: "One remaining point",
        date: "10 Oct 2026",
        correspondent: "To enquiry@library.wales",
        ref: "Further Bute or related material",
        url: w(),
        detail:
          "On 10 October you asked them to confirm whether any further Bute Estate or related material remains. No answer to that single point is in the sample.",
      },
      review: {
        status: "evidence",
        title: "Internal review already given",
        date: "Before 10 Oct 2026",
        correspondent: "NLW FOI",
        ref: "Internal review of FOI/2026/09",
        url: w(),
        detail:
          "Your 10 October email thanks them for the internal-review outcome. The review is what sits behind the Bute searches. It is not an open fight in this sample.",
      },
    },
  },
  {
    id: "nlw-archive-release",
    name: "National Library of Wales — ITV footage release",
    short: "NLW online",
    kind: "authority",
    remit: "Wales Broadcast Archive / Clip Cymru: online access to the 1988 ITV Wales footage.",
    cells: {
      reply: {
        status: "disclosed",
        title: "1988 ITV footage made publicly accessible",
        date: "25 Jul 2025",
        correspondent: "National Library of Wales / Wales Broadcast Archive",
        ref: "GHF-E113 · item-specific online release",
        url: w("/evidence-library/ghf-e113-itv-wales-report-great-house-farm-1988/"),
        detail:
          "The 1988 ITV/HTV Wales report became publicly accessible online through the National Library of Wales's Wales Broadcast Archive / Clip Cymru programme on 25 July 2025 (the item-specific release date recorded in the family evidence chronology). The Library's 9 May 2025 announcement was the general archive-programme announcement, not the date this particular footage went online. This corrects the prior working attribution to ITV itself as the publisher. The fact of online publication establishes that the item is now publicly accessible; it does not by itself prove who knew of it earlier, why it had not been located or made accessible, or deliberate concealment throughout the period the family describes as 38 years. See GHF-E113 for the source record and the questions that remain open.",
      },
    },
  },
  {
    id: "rcahmw",
    name: "RCAHMW — National Monuments Record",
    short: "RCAHMW",
    kind: "authority",
    remit: "NMRW archive scans. RC26-0375.",
    cells: {
      open: {
        status: "dormant",
        title: "September enquiries under RC26-0375",
        date: "8–20 Sep 2026",
        correspondent: "Adam, NMR enquiries",
        ref: "RC26-0375",
        url: w(),
        detail:
          "Requests dated 8, 15, 17 and 20 September sit under RCAHMW reference RC26-0375.",
      },
      reply: {
        status: "closed",
        title: "They treat the September asks as finished",
        date: "6 Oct 2026",
        correspondent: "NMR enquiries",
        ref: "RC26-0375",
        url: w(),
        detail:
          "Their further response of 6 October 2026 takes the position that the requests of 8, 15, 17 and 20 September are fully answered. That is a “no more” on those four asks.",
      },
      chase: {
        status: "dormant",
        title: "Scans ordered, not yet in",
        date: "10 Oct 2026",
        correspondent: "To nmr.wales@rcahmw.gov.uk",
        ref: "Archives 6048945, 6048943, 6048941",
        url: w(),
        detail:
          "On 10 October you ordered scans of Archives 6048945, 6048943 and 6048941. That order is outstanding in this sample. It is a new step, not a reopening of the four answers they say are finished.",
      },
    },
  },
  {
    id: "cadw",
    name: "Cadw and Welsh Government",
    short: "Cadw",
    kind: "authority",
    remit: "1988 listing file, ATISN 27021 and 27589.",
    cells: {
      open: {
        status: "dormant",
        title: "ATISN requests still live",
        date: "10 Oct 2026",
        correspondent: "Welsh Government FOI",
        ref: "ATISN 27021 and ATISN 27589",
        url: w(),
        detail:
          "On 10 October you asked the Welsh Government FOI team for retention and destruction schedules for pre-1997 file series on agricultural tenancy, land and rural policy. You tied that to live requests ATISN 27021 and ATISN 27589 (Cadw listing material) and to the Wales Office file 26FOI 103 / IR/26/16.",
      },
      reply: {
        status: "closed",
        title: "1988 listing file recorded as destroyed",
        date: "Jul 2026",
        correspondent: "Cadw / Welsh Government",
        ref: "Disposal finding on the 1988 listing file",
        url: w(),
        detail:
          "Your 10 October letter to the Complaints Manager and Chief Inspector refers to a finding that the 1988 listing file was disposed of. That is the “nothing further is held” position on the file itself. You have asked for the existing records that sit behind the finding, which is the chase, not a new concession that the file exists.",
      },
      chase: {
        status: "dormant",
        title: "Asking what proves the disposal",
        date: "10 Oct 2026",
        correspondent: "Cadw / Welsh Government Complaints Manager",
        ref: "ATISN 27021",
        url: w(),
        detail:
          "The 10 October letter asks for the existing records behind the disposal finding: the schedule entry, the destruction certificate, or whatever was used to say the 1988 listing file is gone. No answer to that letter is in the sample.",
      },
      review: {
        status: "nuisance",
        title: "Three internal reviews already issued",
        date: "2, 10 and 29 Jul 2026",
        correspondent: "Welsh Government",
        ref: "Reviews of the listing-file requests",
        url: w(),
        detail:
          "You refer to internal-review outcomes dated 2, 10 and 29 July 2026. Three reviews and still no underlying destruction record is a complicated file, not a dormant one.",
      },
      complaint: {
        status: "nuisance",
        title: "Chief Inspector already written to",
        date: "27 Aug and 4 Sep 2026",
        correspondent: "Chief Inspector",
        ref: "Letters after the July reviews",
        url: w(),
        detail:
          "You refer to the Chief Inspector’s letters of 27 August and 4 September 2026. The complaint stage has been used. The 10 October letter is you going back over what those letters did not produce.",
      },
    },
  },
  {
    id: "wales-office",
    name: "Wales Office",
    short: "Wales Office",
    kind: "authority",
    remit: "Pre-devolution file. 26FOI 103.",
    cells: {
      open: {
        status: "dormant",
        title: "Request 26FOI 103",
        date: "2026",
        correspondent: "Wales Office",
        ref: "26FOI 103",
        url: w(),
        detail:
          "The Welsh Government chase of 10 October treats a Wales Office response under 26FOI 103 as already in the history of the case. The opening request itself is not restated in the October mail.",
      },
      reply: {
        status: "nuisance",
        title: "A response is on the file",
        date: "2026",
        correspondent: "Wales Office",
        ref: "26FOI 103",
        url: w(),
        detail:
          "A substantive Wales Office response exists under 26FOI 103. Its text is not in the October sample used for this chart, so the slice is marked complicated: cited, not re-read here.",
      },
      review: {
        status: "nuisance",
        title: "Internal review IR/26/16",
        date: "2026",
        correspondent: "Wales Office",
        ref: "IR/26/16",
        url: w(),
        detail:
          "Internal review IR/26/16 is cited alongside 26FOI 103. The review has been taken. The outcome is not quoted in the mail this chart was drawn from.",
      },
    },
  },
  {
    id: "tna",
    name: "The National Archives",
    short: "TNA",
    kind: "authority",
    remit: "1910 Valuation Office map, and a delayed WDTK request.",
    cells: {
      open: {
        status: "dormant",
        title: "Location-only request for the 1910 map",
        date: "10 Oct 2026",
        correspondent: "FOIRequests@nationalarchives.gov.uk",
        ref: "OS Glamorgan XLVII.6",
        url: w(),
        detail:
          "You made a Freedom of Information request that was a location request only: the Valuation Office Survey 1910 sheet for OS Glamorgan XLVII.6, covering Llandough / Great House Farm. You were not asking for a copy or a screen-room appointment. A separate WhatDoTheyKnow request, “Great House Farm, Llandough, Cardiff (BP vs Buckler 1987)”, was already late by 1 October.",
      },
      reply: {
        status: "evidence",
        title: "They named the Valuation Office map",
        date: "12 Oct 2026",
        correspondent: "FOI Requests, The National Archives",
        ref: "Discovery link for the 1910 sheet",
        url: w(),
        detail:
          "On 12 October The National Archives wrote that, on the information you gave, they believe they have identified the Valuation Office map covering the property, and they sent a Discovery link. That is evidence in from the location request.",
      },
      chase: {
        status: "nuisance",
        title: "The other request is past its deadline",
        date: "1 Oct 2026",
        correspondent: "WhatDoTheyKnow notice",
        ref: "BP vs Buckler 1987 — TNA delay",
        url: w(),
        detail:
          "WhatDoTheyKnow recorded on 1 October 2026 that The National Archives had not replied promptly to “Great House Farm, Llandough, Cardiff (BP vs Buckler 1987)”. That request is a separate, late file sitting next to the map request they did answer.",
      },
    },
  },
  {
    id: "hmlr",
    name: "HM Land Registry",
    short: "Land Reg.",
    kind: "authority",
    remit: "Title WA231076, application N610CGV, first registration.",
    cells: {
      open: {
        status: "dormant",
        title: "A run of enquiry numbers",
        date: "Sep–Oct 2026",
        correspondent: "HM Land Registry",
        ref: "N610CGV · WA231076 · WA240304",
        url: w(),
        detail:
          "Enquiry references in the mailbox include 260917-6718215 (application N610CGV, title WA231076), 260928-6762800, 260928-6762801, 260929-6766714 and 261007-6799563. One automated reply said an email address is no longer supported. Another mailbox is not monitored.",
      },
      reply: {
        status: "nuisance",
        title: "“Already been raised”",
        date: "10 Oct 2026",
        correspondent: "Central, Land Registry",
        ref: "260917-6718215",
        url: w(),
        detail:
          "On 10 October, Central wrote on 260917-6718215 that the matter you contacted them about has already been raised. Combined with unmonitored mailboxes, the first-line channel is circular: new enquiry numbers pointing back at an existing file.",
      },
      chase: {
        status: "dormant",
        title: "Subject access still inside its deadline",
        date: "1 Oct 2026",
        correspondent: "Data Protection, Land Registry",
        ref: "SAR — WA231076 / WA240304 — due 28 Oct 2026",
        url: w(),
        detail:
          "You sent a subject access request on 28 September for titles WA231076 and WA240304, Williams / Buckler, Great House Farm. On 1 October Data Protection said it would be handled under UK GDPR, with a statutory deadline of 28 October 2026. A preservation notice was also acknowledged automatically.",
      },
      complaint: {
        status: "evidence",
        title: "Stage one, stage two, and a 43-document schedule",
        date: "19 Apr and 25 May 2026",
        correspondent: "HM Land Registry complaints",
        ref: "Stage-one and stage-two decisions",
        url: w(),
        detail:
          "On 10 October you told the Independent Complaints Reviewer that you hold the stage-one decision of 19 April 2026, the stage-two decision of 25 May 2026, and a schedule of 43 documents on the first-registration file. The schedule is evidence in. The conclusions of the two decisions are not restated in that email.",
      },
      regulator: {
        status: "nuisance",
        title: "ICR/090/26 — a letter that had not arrived",
        date: "12 Oct 2026",
        correspondent: "Independent Complaints Reviewer",
        ref: "ICR/090/26",
        url: w(),
        detail:
          "ICR/090/26 is the independent review of the Land Registry complaint. The office acknowledged further emails on 29 September. On 12 October they wrote that you appeared not to have received their letter of 9 October, and they attached it again. The reviewer is engaged. The correspondence itself is unreliable.",
      },
    },
  },
  {
    id: "mod",
    name: "Ministry of Defence",
    short: "MOD",
    kind: "authority",
    remit: "1988 eviction, FOI2026/09019, SAR DPR2026/46503.",
    cells: {
      open: {
        status: "dormant",
        title: "FOI and a subject access request",
        date: "5 Aug 2026 onward",
        correspondent: "MOD FOI and DBS",
        ref: "FOI2026/09019 · DPR2026/46503",
        url: w(),
        detail:
          "Two tracks. FOI2026/09019 asks about possible UK Armed Forces involvement in the 1988 events at Tŷ Mawr. Subject access request DPR2026/46503 was received by Defence Business Services on 5 August 2026. WhatDoTheyKnow also carries “1988 Dispossession of Great House Farm, Llandough from the Williams/Buckler Family”, which notified a new response on 10 October.",
      },
      reply: {
        status: "suspicious",
        title: "Section 23(5), and a SAR with nothing in scope",
        date: "9 Oct 2026",
        correspondent: "MOD FOI and DBS Disclosures",
        ref: "FOI2026/09019 · DPR2026/46503",
        url: w(),
        detail:
          "On the FOI, the Ministry relied on section 23(5) for the Special Forces part: a neither-confirm-nor-deny exemption. On the SAR, DBS wrote on 9 October 2026, late, that no information in scope was held. A blank SAR on an eviction in which armed forces have been asked about, paired with a section 23 exemption, is marked questionable. The “nothing in scope” sentence, taken alone, would have been orange.",
      },
      chase: {
        status: "dormant",
        title: "The non-Special-Forces remainder",
        date: "10 Oct 2026",
        correspondent: "To cio-foi@mod.gov.uk",
        ref: "FOI2026/09019 clarification",
        url: w(),
        detail:
          "On 10 October you asked the FOI team to clarify the non-Special-Forces remainder and the existing retention and search records. No answer to that clarification is in the sample. WhatDoTheyKnow’s 10 October notification of a new response on the 1988 dispossession request is noted, but the response text is not in the Gmail notice.",
      },
      review: {
        status: "dormant",
        title: "Internal review of the SAR handling",
        date: "10 Oct 2026",
        correspondent: "To CIO-FOI-IR@mod.gov.uk",
        ref: "DPR2026/46503",
        url: w(),
        detail:
          "On 10 October you requested an internal review of the handling and classification of the request about possible UK Armed Forces involvement in the 1988 eviction, reference DPR2026/46503. No review outcome is in the mailbox.",
      },
    },
  },
  {
    id: "nactso",
    name: "National Counter Terrorism Security Office",
    short: "NaCTSO",
    kind: "authority",
    remit: "WhatDoTheyKnow request “BP vs Buckler 1987”.",
    cells: {
      open: {
        status: "dormant",
        title: "WDTK request BP vs Buckler 1987",
        date: "2026",
        correspondent: "NaCTSO via WhatDoTheyKnow",
        ref: "BP vs Buckler 1987",
        url: w(),
        detail:
          "A WhatDoTheyKnow request titled “BP vs Buckler 1987” is with the National Counter Terrorism Security Office. The Gmail record is the notification stream, not the request text.",
      },
      reply: {
        status: "nuisance",
        title: "Several responses, text not in Gmail",
        date: "29 Sep, 1 Oct, 9 Oct 2026",
        correspondent: "NaCTSO via WhatDoTheyKnow",
        ref: "New-response notices",
        url: w(),
        detail:
          "WhatDoTheyKnow notified new responses on 29 September, 1 October (twice) and 9 October 2026. The notices do not include the response text, so this slice is marked complicated: something was sent, and it is not yet read into the chart.",
      },
    },
  },
  {
    id: "moj",
    name: "Ministry of Justice",
    short: "Justice",
    kind: "authority",
    remit: "FOI 260813002, under internal review.",
    cells: {
      open: {
        status: "dormant",
        title: "FOI 260813002",
        date: "Before 13 Aug 2026",
        correspondent: "Ministry of Justice",
        ref: "FOI 260813002",
        detail:
          "An FOI to the Ministry of Justice, reference 260813002, is in the mailbox only through the internal-review acknowledgement. The original request text is not in this sample.",
      },
      review: {
        status: "dormant",
        title: "Internal review acknowledged",
        date: "9 Oct 2026",
        correspondent: "NSUKilo, Ministry of Justice",
        ref: "Review of FOI 260813002, requested 13 Aug 2026",
        detail:
          "On 9 October 2026 NSUKilo at justice.gov.uk acknowledged the internal review you requested on 13 August 2026 of FOI 260813002. Acknowledgement is not an outcome. The review is dormant until the decision arrives.",
      },
    },
  },
  {
    id: "mp",
    name: "Stephen Doughty MP",
    short: "Doughty",
    kind: "political",
    remit: "Constituency casework on N610CGV.",
    cells: {
      open: {
        status: "evidence",
        title: "Office forwarded the Land Registry letter",
        date: "18 Sep 2026",
        correspondent: "Office of Stephen Doughty MP",
        ref: "HMLR N610CGV",
        url: w(),
        detail:
          "On 18 September the MP’s office forwarded a letter from HM Land Registry’s Chief. That letter is evidence in the casework file. You followed up on 10 October about N610CGV and the casework log.",
      },
      reply: {
        status: "dormant",
        title: "Automatic reply only",
        date: "28 Sep 2026",
        correspondent: "stephen.doughty.mp@parliament.uk",
        ref: "Auto-reply on the 719/26 note",
        detail:
          "An automatic reply on 28 September confirmed a related email (subject access, crime-recording, and a search note on police FOI 719/26) had been received, and that the office is behind on mail. No substantive reply to the 10 October follow-up is in the sample.",
      },
    },
  },
  {
    id: "cotswold",
    name: "Cotswold Archaeology",
    short: "Cotswold",
    kind: "private",
    remit: "1994 early-medieval cemetery archive.",
    cells: {
      open: {
        status: "dormant",
        title: "Preservation notice, then a copy request",
        date: "10 Oct 2026",
        correspondent: "Cotswold Archaeology",
        ref: "1994 Llandough cemetery archive",
        url: w(),
        detail:
          "A preservation notice had already been served. On 10 October you asked whether they hold any retained copy of the 1994 early-medieval cemetery excavation archive or report for Llandough / Great House Farm.",
      },
      reply: {
        status: "evidence",
        title: "The report is on their website",
        date: "12 Oct 2026",
        correspondent: "Paolo Guarino",
        ref: "reports.cotswoldarchaeology.co.uk",
        url: w(),
        detail:
          "On 12 October Paolo Guarino wrote that the report is online at reports.cotswoldarchaeology.co.uk, searchable by keyword. That is evidence in from a private holder. Cotswold Archaeology is not a public authority, so the inner FOI rings are not a legal path against them.",
      },
    },
  },
  {
    id: "linklaters",
    name: "Linklaters — archives",
    short: "Linklaters",
    kind: "private",
    remit: "BP Properties and BP Pension Trust files, 1982–1988.",
    cells: {
      open: {
        status: "dormant",
        title: "Preservation and access request",
        date: "10 Oct 2026",
        correspondent: "archives@linklaters.com",
        ref: "BP files 1982–1988",
        url: w(),
        detail:
          "You referred to a preservation notice already served and asked the records team to confirm whether any client files, pleadings, instructions, disclosure schedules or title papers survive for BP Properties / BP Pension Trust and Great House Farm / Llandough, 1982–1988. No reply is in the sample. Linklaters is not a public authority.",
      },
    },
  },
  {
    id: "itv",
    name: "ITV Archive",
    short: "ITV Archive",
    kind: "private",
    remit: "Broadcaster/archive source for the 1988 ITV/HTV Wales report; ITV enquiries about the original transmission and production records remain open. Online access in July 2025 was through the National Library of Wales archive programme, not a separate ITV publication.",
    cells: {
      open: {
        status: "dormant",
        title: "Archive search for December 1988",
        date: "10 Oct 2026",
        correspondent: "ITV",
        ref: "Tŷ Mawr demolition, about ST 168 733",
        url: w(),
        detail:
          "You asked ITV to search for footage of Great House Farm / Tŷ Mawr, Llandough-juxta-Penarth, adjoining St Dochdwy’s, around the December 1988 demolition.",
      },
      reply: {
        status: "closed",
        title: "Automated dead end",
        date: "10 Oct 2026",
        correspondent: "ITV clipsales, then viewers.requests",
        ref: "Wrong inbox, then a canned refusal",
        url: w(),
        detail:
          "clipsales@itv.com replied automatically that the inbox is only for licensing footage, and pointed personal research at viewers.requests. That address then sent a canned reply: the service is only for viewers wanting copies of programmes. Neither message searched an archive. For a research request, that is them saying there is nothing further this channel will do.",
      },
    },
  },
  {
    id: "social",
    name: "Social media artifacts",
    short: "Social",
    kind: "private",
    remit: "Posts, clips, comments and secondary reporting found on X, Facebook, YouTube, local groups and news shares.",
    cells: {
      open: {
        status: "evidence",
        title: "Artifacts harvested",
        date: "ongoing",
        detail: "Public posts, shares and secondary reporting that name the farm, the 1988 eviction, or the title dispute. Kept as contemporaneous public record, not as formal disclosure.",
        url: w("category/social-media"),
      },
      reply: {
        status: "evidence",
        title: "Clips and shares logged",
        detail: "ITV-era references, local commentary, and later social posts that corroborate or contradict the received account. Indexed against the scene list.",
        url: w("category/social-media"),
      },
      chase: {
        status: "dormant",
        title: "Further scrape pending",
        detail: "Automated harvest continues. New hits are added when they surface.",
      },
    },
  },
];

export type ObligationStatus = "awaiting" | "requested" | "deadline" | "draft";

export type Obligation = {
  partyId: string;
  title: string;
  status: ObligationStatus;
  detail: string;
  deadline?: string;
  url?: string;
};

/** Live actions and deadlines, kept distinct from the historical ring evidence. */
export const obligations: Obligation[] = [
  {
    partyId: "llandough",
    title: "Acknowledge complaint and appoint independent investigator",
    status: "awaiting",
    detail: "The 26 December complaint and 17:56 supplement were sent to the Clerk and copied to the Chair. Independence, investigator identity and timetable were requested.",
    url: "https://mail.google.com/mail/?authuser=hywelapbuckler@gmail.com#all/thread-f:1885661959253508034",
  },
  {
    partyId: "llandough",
    title: "Produce the 10 December policy decision record",
    status: "requested",
    detail: "Agenda, report, approved policy, minutes, exact resolution, votes, declarations of interest and decision-makers requested.",
  },
  {
    partyId: "llandough",
    title: "Confirm each request's live / withdrawn / closed status",
    status: "awaiting",
    detail: "The supplement records the 19 November withdrawal, limited 23 November revocation, contradictory 1 December wording and 13 December chase. The 13 October request and SAR remain withdrawn.",
  },
  {
    partyId: "llandough",
    title: "Arrange VG41 file inspection or itemise the charge",
    status: "requested",
    detail: "Approximately 500 items from 1983–1987 were identified on 11 November. The approximately £100 copying offer plus postage was not accepted; inspection and an itemised lawful fee basis were sought.",
  },
  {
    partyId: "llandough",
    title: "Written preservation and successor-transfer undertaking",
    status: "requested",
    detail: "The complaint asks for a named officer, no destruction, an inventory checked against contents, and transfer of live requests and complaints to the successor authority without restarting clocks.",
  },
  {
    partyId: "llandough",
    title: "Wider substantive complaint / mediation",
    status: "draft",
    detail: "The broader complaint to Dr Mo Misra remains a Gmail draft and has not been sent. Mediation through Councillor Chris Franks remains the stated preferred route.",
  },
  {
    partyId: "llandough",
    title: "Append VG41 instrument, transfer and physical-check questions to one queued draft",
    status: "requested",
    detail: "The existing HubSpot preservation notice is letter 08. A 20 December review marked it CHANGES NEEDED and not 10/10; it must be merged with, not duplicated by, the later preservation-gap text. A 26 December HubSpot instruction asks for these questions to be appended to that single draft: identify the instrument for the green and the 1982 Penarth transfer; physically check the approximately 500-item VG41 file against its label; and give a preservation accept/reject with named officer and scope. Completion of the append is not verified. No external send is recorded; no Gmail draft for this notice was found.",
  },
  {
    partyId: "llandough",
    title: "Preservation notice letter 08 — HubSpot draft, not sent",
    status: "draft",
    detail: "HubSpot’s 20 December review found letter 08 already exists, marked CHANGES NEEDED and not 10/10. It must be merged with later preservation text as one recipient draft. The 26 December holder-question instruction asks for further questions to be appended. No external send is recorded and no Gmail draft for this notice was found.",
  },
  {
    partyId: "llandough",
    title: "Catalogue the 26 December complaint and obtain the 10 December decision record",
    status: "requested",
    detail: "A 26 December HubSpot catalogue instruction asks that the two sent complaint messages be attached to the existing Llandough series. The 10 December minutes and approved policy, and a catalogue entry for the 21 December Clerk email, remain to be verified. The catalogue review counted 69/69 Llandough Community Council entries and 401/401 Llandough entries; the VG41 term was not fully readable, so absence is not established.",
  },
  {
    partyId: "vale-foi",
    title: "WDTK 2020/01590/HYB / Vale 00212103 — ICO escalation",
    status: "awaiting",
    detail: "ICO escalation filed 16 December 2026; no case reference or outcome verified in this update.",
  },
  {
    partyId: "vale-foi",
    title: "Vale 00212103 — outer follow-up date",
    status: "deadline",
    detail: "The internal-review deadline expired 17 November 2026. Keep the separate WDTK track open pending response to the ICO escalation.",
    deadline: "18 Jan 2027",
  },
  {
    partyId: "vale-foi",
    title: "Planning appendices C, D and E",
    status: "awaiting",
    detail: "Still outstanding on the evidence recorded for Vale request 00211557.",
  },
];

export const sampledThrough = "26 December 2026";

export function dormantDetail(party: Party, ring: Ring): string {
  if (party.kind === "private" && (ring.id === "regulator" || ring.id === "democratic" || ring.id === "forum")) {
    return `${party.name} is not a public authority. The ICO, the Ombudsman and the Information Rights Tribunal are not a path against them. What is left, if a record is still missing, is a further preservation request or an order in the underlying case. Nothing in the mailbox shows that step.`;
  }
  if (party.kind === "political" && ring.id !== "open" && ring.id !== "reply" && ring.id !== "chase") {
    return "An MP’s office is casework, not a body you take to the ICO. The next step is a chase to the office, or asking them to press the authority that actually holds the file. That chase is not in the mailbox beyond what the other slices show.";
  }
  const next: Record<RingId, string> = {
    open: `No opening request to ${party.name} is in the mailbox sample used for this chart.`,
    reply: `No substantive reply from ${party.name} is in the mailbox yet.`,
    chase: `No clarification or chase to ${party.name} is recorded here.`,
    review: `No internal review has been asked of ${party.name}.`,
    complaint: `No formal complaint to ${party.name} under their own complaints procedure is recorded.`,
    regulator: `Not yet taken to the independent reviewer. For most of these bodies that is the Information Commissioner, after the internal review. For Land Registry it is the Independent Complaints Reviewer.`,
    democratic: `Not yet taken to the MP, the council chamber, scrutiny, or the Public Services Ombudsman for Wales as a complaint about ${party.name}.`,
    forum: `Not yet appealed to the First-tier Tribunal (Information Rights), and not raised as a judicial review.`,
  };
  return next[ring.id];
}

export function resolveCell(party: Party, ring: Ring): Cell {
  return (
    party.cells[ring.id] ?? {
      status: "dormant",
      title: "Not opened",
      detail: dormantDetail(party, ring),
    }
  );
}
