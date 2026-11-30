/**
 * BLOG POSTS
 * ----------
 * Video-led blog for search and discoverability. Each post is data here;
 * the list lives at /blog and each post at /blog/<slug>. Draft content,
 * edit freely. Bodies are simple blocks:
 *   h = subheading, p = paragraph, img = image, list = bullet list,
 *   table = data table (head + rows; numbers people can quote).
 *
 * CITABLE POSTS: data posts can also carry `method` (how it was counted),
 * `sources`, and `dataset` (a CSV in /public/data). The post page then shows
 * a "How I counted" section, a source list, a dataset download, and a
 * "How to cite this" box, and adds Google Scholar + Dataset markup.
 */
export type PostBlock =
  | { type: "h" | "p"; text: string }
  | { type: "img"; src: string; caption?: string }
  | { type: "list"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][]; note?: string };

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: string; // Career | Media | Teaching
  excerpt: string;
  cover?: string;
  video?: { kind: "youtube" | "tiktok"; href: string; youtubeId?: string };
  cta?: { label: string; href: string };
  featured?: boolean; // true = shown as the big post at the top of /blog
  updated?: string; // YYYY-MM-DD, when the post or its data was last revised
  tags: string[];
  body: PostBlock[];
  // ---- Citable data posts (all optional) ----
  method?: string[]; // "How I counted": one line per rule
  sources?: { text: string; url?: string }[];
  dataset?: {
    name: string;
    description: string;
    csv: string; // path under /public, e.g. "/data/svl06-....csv"
    collected: string; // when the data was pulled, e.g. "2026-11-22"
    size: string; // e.g. "1,060 job ads"
  };
};

export const posts: Post[] = [
  {
    slug: "posted-pay-vs-real-pay-it-philippines-2026",
    title: "Posted Pay vs Real Pay: What IT Workers in the Philippines Really Earn (2026)",
    date: "2026-11-28",
    category: "Research",
    featured: true,
    excerpt:
      "Only 22% of live IT job ads in the Philippines show any pay. I compared 4 salary sources (job ads, Indeed, a headhunter's guide, and the PSA payroll survey) to see why the same job shows 4 different numbers.",
    cover: "https://i.ytimg.com/vi/I4JNb9pboIo/maxresdefault.jpg",
    video: { kind: "youtube", href: "https://www.youtube.com/watch?v=I4JNb9pboIo", youtubeId: "I4JNb9pboIo" },
    tags: ["IT salary", "Philippines", "Job ads", "Pay transparency"],
    body: [
      { type: "p", text: "The same IT job in the Philippines shows four different salaries depending on where you look. Under my videos, one side says the pay I quote is too high and the other says it is too low. Both can be right, because every pay number answers a different question. This post puts four sources side by side so you can see which question each one answers." },
      { type: "h", text: "Key findings" },
      { type: "list", items: [
        "Only 1,469 of 6,532 live IT job ads on JobStreet Philippines (22%) show any monthly peso pay (November 24, 2026).",
        "Entry-level IT job ads with pay: median ₱23,500 a month (middle half ₱19,500 to ₱26,000; n = 110).",
        "Indeed Philippines' IT support median (₱22,716) is built from job postings over the past 36 months, not from worker reports.",
        "A headhunter's guide puts a Level 1 service desk analyst at ₱40,000 to ₱65,000+, which covers the top of the market.",
        "The PSA payroll survey puts the whole Information and Communications industry at an average of ₱43,676 a month (August 2024).",
      ] },
      { type: "table", caption: "Table 1. Four sources, four questions", head: ["Source", "What it measures", "IT figure (₱ per month)"], rows: [
        ["JobStreet entry-level ads", "What companies post up front", "Median 23,500"],
        ["JobStreet help desk ads, all levels", "What companies post up front", "Median 26,125"],
        ["Indeed PH, IT support page", "Job-posting pay, past 36 months", "Median 22,716"],
        ["Curran Daly 2026, L1 service desk", "Headhunted roles, top employers", "40,000 to 65,000+"],
        ["PSA OWS 2024, ICT industry", "Employer payroll, whole industry (mean)", "Average 43,676"],
      ], note: "Posted pay is what an ad says, not an actual offer. PSA is a mean across the whole industry and counts only firms with 10 or more workers." },
      { type: "h", text: "Source 1: job ads show only part of the market" },
      { type: "p", text: "On November 24, 2026, JobStreet Philippines had 6,532 live IT job ads. Only 1,469 of them (22%) showed any monthly peso pay. So every salary figure built from job ads, including mine, describes the companies that chose to show pay, and the range they were willing to say up front." },
      { type: "table", caption: "Table 2. Posted pay by experience asked (JobStreet PH, November 24, 2026)", head: ["Experience asked in the ad", "Median posted pay (₱/month)"], rows: [
        ["Entry level / fresh grad", "23,500"],
        ["1 year", "35,000"],
        ["2 years", "40,500"],
        ["3 years", "67,500"],
        ["5 years", "85,000"],
        ["7 years", "125,000"],
      ], note: "Entry-level sample n = 110; 1 in 4 entry-level ads post under ₱20,000." },
      { type: "h", text: "Source 2: the salary site is mostly job ads too" },
      { type: "p", text: "Many people treat Indeed's salary pages as real pay. But Indeed's own FAQ for the IT support page says the figure is based on about 2,200 salaries taken from job postings on Indeed in the past 36 months. That makes it another view of posted pay, averaged over three years, not a survey of what workers earn." },
      { type: "table", caption: "Table 3. Indeed Philippines median monthly pay by IT role (pages updated November 2026)", head: ["Role", "Median (₱)", "10th to 90th percentile (₱)", "Data points"], rows: [
        ["IT support", "22,716", "10,732 to 48,083", "2,175"],
        ["Technical support representative", "22,550", "13,922 to 36,525", "2,245"],
        ["IT technician", "22,837", "12,032 to 43,347", "1,051"],
        ["Helpdesk support", "25,876", "10,978 to 60,995", "n/a"],
        ["Junior software engineer", "25,541", "14,738 to 44,262", "112"],
        ["Data analyst", "33,234", "17,062 to 64,732", "1,115"],
        ["Web developer", "33,494", "17,082 to 65,676", "841"],
        ["QA tester", "37,248", "19,981 to 69,435", "233"],
        ["Systems administrator", "39,876", "21,072 to 75,459", "487"],
        ["Cloud engineer", "39,914", "18,676 to 85,305", "213"],
        ["Network operations technician", "40,169", "21,830 to 73,911", "127"],
        ["Software engineer", "43,060", "22,519 to 82,336", "1,053"],
        ["Network engineer", "43,080", "21,332 to 87,000", "454"],
        ["Cybersecurity analyst", "53,077", "29,829 to 94,442", "n/a"],
      ] },
      { type: "h", text: "Source 3: the headhunter covers the top of the market" },
      { type: "p", text: "Curran Daly's 2026 Philippines Salary Guide lists a Level 1 IT service desk analyst at a ₱40,000 minimum, ₱50,000 average, and ₱65,000+ maximum, and Level 2 to 3 at ₱80,000 to ₱120,000+. A Java software engineer averages ₱80,000. That average of ₱50,000 is higher than 9 out of 10 of Indeed's IT support numbers. Same job title, different market: headhunters mostly fill roles for multinationals and captive offices, and the guide gives no sample size." },
      { type: "h", text: "Source 4: the government payroll survey" },
      { type: "p", text: "The PSA 2024 Occupational Wages Survey (reference period August 2024) is the closest to actual pay, because employers report what they pay. Information and Communications is the top-paying industry, with an average of ₱43,676 a month (₱40,931 basic plus ₱2,745 allowances), against a national average of ₱21,544. But it is a mean across the whole industry, it includes senior and managerial pay, it counts only firms with 10 or more workers, and it has no help desk row." },
      { type: "h", text: "How to read any salary number" },
      { type: "list", items: [
        "Ask which question it answers: what companies post, what job sites average, what headhunters see, or what payrolls report.",
        "Check the level: entry, all levels, or senior.",
        "Check the employer type: local SME, BPO, multinational, or government.",
        "Check median versus average: an average is pulled up by a few very high salaries.",
        "Freelance and direct foreign clients are missing from all four sources; there is no Philippines-wide source for them yet.",
      ] },
    ],
    method: [
      "JobStreet Philippines: every live IT job ad pulled on November 24, 2026 (6,532 ads); 1,469 showed monthly peso pay. Pay ranges count as their midpoint. Posted pay, not actual offers.",
      "Entry level: a strict filter on title and experience asked (fresh grad, entry level, no experience, 0 to 1 year); n = 110 ads with pay.",
      "Indeed Philippines: role salary pages read on November 15 to 16, 2026; the method note comes from Indeed's own FAQ on the IT support page.",
      "Curran Daly + Associates 2026 Salary Guide: one recruiter, top employers, no sample size published (pages 8 and 11).",
      "PSA 2024 Occupational Wages Survey: reference period August 2024, firms with 10 or more workers, industry averages (means).",
      "I am an IT instructor, not an HR practitioner. The numbers come from these sources; the reading of them is mine.",
    ],
    sources: [
      { text: "JobStreet Philippines, 6,532 live IT job ads, posted pay, pulled November 24, 2026 (author's count)." },
      { text: "Indeed Philippines, IT support salaries (from job postings, updated November 15, 2026).", url: "https://ph.indeed.com/career/it-support/salaries" },
      { text: "Curran Daly + Associates, 2026 Philippines Salary Guide.", url: "https://currandaly.com/wp-content/uploads/2026/03/2026-Salary-Guide.pdf" },
      { text: "Philippine Statistics Authority, 2024 Occupational Wages Survey (reference period August 2024).", url: "https://psa.gov.ph/system/files/lsredsd/1_2024-OWS-Press-Release-250923_17October2025_MLB_rev28Oct2025-signed.pdf" },
      { text: "BusinessWorld, \"ICT workers post top national average monthly wage,\" November 30, 2025.", url: "https://bworldonline.com/economy/2025/11/30/715474/ict-workers-post-top-national-average-monthly-wage/" },
    ],
    dataset: {
      name: "Philippine IT Pay by Source, November 2026",
      description: "Posted pay from JobStreet Philippines job ads (share showing pay, entry-level median, pay by experience asked), Indeed Philippines medians for 14 IT roles, and the headhunter and PSA reference figures used in the comparison.",
      csv: "/data/ph-it-pay-by-source-2026-11.csv",
      collected: "2026-11-24",
      size: "6,532 job ads + 14 Indeed role pages + 2 reference sources",
    },
  },
  {
    slug: "it-certification-tier-list-philippines-2026",
    title: "IT Certification Tier List Philippines 2026: Is CCNA Worth It? (1,060 Job Ads)",
    date: "2026-11-24",
    category: "Research",
    excerpt:
      "I read 1,060 JobStreet Philippines job ads in full to rank 10 IT certifications. 608 ads named a cert, almost always as \"preferred\". Only 7 of 88 CCNA ads require it.",
    cover: "https://i.ytimg.com/vi/uJkZEmEV8nc/maxresdefault.jpg",
    video: { kind: "youtube", href: "https://www.youtube.com/watch?v=uJkZEmEV8nc", youtubeId: "uJkZEmEV8nc" },
    tags: ["IT certification", "CCNA", "CompTIA", "Philippines"],
    body: [
      { type: "p", text: "\"Is CCNA worth it?\" A viewer asked in all caps, so I let the job ads answer. I read 1,060 JobStreet Philippines ads in full, every result of each certification's search listed in the last 30 days, and counted which certs they name and whether they require them." },
      { type: "h", text: "Key findings" },
      { type: "list", items: [
        "608 of the 1,060 ads named at least one IT certification.",
        "Almost every mention says \"preferred\" or \"a plus\". Only 7 of 88 CCNA ads require it, and those also ask for years of experience.",
        "0 ads required CompTIA A+ or Network+ outright.",
        "\"Google IT Support\" returned 0 JobStreet Philippines results in the last 30 days.",
        "A certification is a tiebreaker in Philippine IT job ads, not the door.",
      ] },
      { type: "h", text: "The tier list (for your first certification)" },
      { type: "table", caption: "Table 1. Tiers for a first IT certification", head: ["Tier", "Certifications"], rows: [
        ["S", "CCNA, CompTIA Security+"],
        ["A", "CompTIA Network+, AZ-900 Azure Fundamentals"],
        ["B", "ITIL 4 Foundation, CompTIA A+"],
        ["C", "TESDA CSS NC II, AWS Cloud Practitioner"],
        ["F", "Google IT Support Certificate, CEH (for beginners)"],
        ["Later, not first", "CCNP, CISSP"],
      ], note: "My own certs are CompTIA A+ and Google certificates. A+ landed in B and Google IT Support in F: the job ads decided, not me." },
      { type: "h", text: "What the ads actually ask for" },
      { type: "table", caption: "Table 2. Certifications named in 1,060 JobStreet Philippines ads (November 22, 2026)", head: ["Certification", "Ads naming it", "Required (hand-checked)", "Entry-titled ads"], rows: [
        ["ITIL (any mention)", "373", "2", "18"],
        ["CCNA", "88", "7", "5"],
        ["CompTIA Security+", "86", "2", "6"],
        ["CompTIA Network+", "64", "0", "7"],
        ["CCNP", "61", "not hand-checked", "0"],
        ["Microsoft Certified (any)", "59", "not hand-checked", "2"],
        ["CISSP", "56", "not hand-checked", "0"],
        ["CompTIA A+", "51", "0", "8"],
        ["AZ-900", "26", "0", "3"],
        ["CEH", "25", "0", "0"],
        ["AWS (any cert)", "24", "0", "0"],
        ["AWS Cloud Practitioner", "5", "0", "0"],
        ["TESDA (any)", "5", "0", "0"],
        ["Google IT Support", "0", "0", "0"],
      ], note: "Most ITIL mentions ask for knowledge of ITIL processes; 172 use cert wording. Small samples: TESDA CSS NC II (2 ads) and AWS Cloud Practitioner (5 ads)." },
      { type: "h", text: "What each cert costs (in pesos)" },
      { type: "table", caption: "Table 3. Official exam prices, checked November 22, 2026", head: ["Certification", "Official price", "About ₱"], rows: [
        ["TESDA CSS NC II", "₱1,049 full assessment", "1,049"],
        ["AZ-900", "US$50 (Philippines price)", "3,185"],
        ["Google IT Support", "US$20 a month, 3 to 6 months", "3,822 to 7,644"],
        ["AWS Cloud Practitioner", "US$100", "6,370"],
        ["CompTIA Network+", "US$279 voucher", "17,771"],
        ["CCNA 200-301", "US$300", "19,109"],
        ["CompTIA Security+ V8", "US$307 voucher", "19,555"],
        ["CompTIA A+", "US$192 x 2 exams", "24,459"],
        ["ITIL 4 Foundation", "US$598 self-study bundle", "38,090"],
        ["CEH (self-study)", "US$100 application + US$950 exam", "66,881"],
      ], note: "Converted at the BSP reference rate of ₱63.696 per US$1 (November 20, 2026). Prices change; check the official page before you pay. CEH self-study also needs 2 years of infosec work to be approved." },
      { type: "h", text: "What this means for students" },
      { type: "p", text: "Pick a first cert by the job you are aiming for, then build the experience the ad asks for next to it. For network roles, CCNA is the most-named cert, but the ads that require it also want years of experience. For help desk and service desk, A+ and Network+ show up as nice-to-haves, so a home lab and an OJT that proves you can troubleshoot may count for more than the paper." },
    ],
    method: [
      "Source: JobStreet Philippines only, filter \"listed in last 30 days\", pulled November 22, 2026 (about 18:30 to 20:45 Philippine time).",
      "For each certification, every result of its JobStreet search was collected; the union is 1,060 unique ads after removing duplicates.",
      "Every ad was opened and its full description read. An ad counts for a cert only if its title or description names it.",
      "\"Required\" means the ad says required, must, or mandatory. Every required hit for CCNA, Security+, A+, CEH, and ITIL was read by hand.",
      "Reposts with the same title and company were counted once.",
      "JobStreet's broad search is loose: \"CCNA\" returns 603 results, but only 89 ads actually say CCNA (88 after reposts). Never quote a JobStreet result total as \"ads that ask for X\".",
      "These are ads that mention a cert, not hires and not salaries.",
    ],
    sources: [
      { text: "JobStreet Philippines, 1,060 job ads read in full, listed in the last 30 days, pulled November 22, 2026 (author's count)." },
      { text: "TESDA, Promulgated Assessment Fees, Circular No. 072 s. 2021." },
      { text: "Microsoft Learn, Azure Fundamentals (AZ-900), price by country." },
      { text: "Grow with Google Philippines, Google Career Certificates FAQ." },
      { text: "Amazon Web Services, AWS Certified Cloud Practitioner exam page." },
      { text: "CompTIA store (emerging market pricing), A+, Network+, and Security+ vouchers." },
      { text: "Cisco, CCNA 200-301 exam page." },
      { text: "PeopleCert, ITIL 4 Foundation purchase options." },
      { text: "EC-Council, CEH application process and eligibility." },
      { text: "Bangko Sentral ng Pilipinas, reference exchange rate, November 20, 2026 (₱63.696 per US$1)." },
    ],
    dataset: {
      name: "IT Certifications in Philippine Job Ads, November 2026",
      description: "For each IT certification: unique JobStreet Philippines ads naming it, how many require it (hand-checked where marked), entry-titled ads, the tier for a first cert, and the official exam price in US dollars and pesos.",
      csv: "/data/ph-it-certs-in-job-ads-2026-11.csv",
      collected: "2026-11-22",
      size: "1,060 job ads",
    },
  },
  {
    slug: "freelance-vs-it-job-philippines-2026",
    title: "Freelance vs IT Job in the Philippines 2026: I Counted 200 Posts",
    date: "2026-11-29",
    category: "Research",
    excerpt:
      "100 freelance IT posts from foreign clients vs 100 IT job ads, same roles. Freelance median ₱89,696 vs ₱55,000 for job ads, but the gap closes at senior level. Final score: Job 2, Freelance 1, 2 ties.",
    cover: "https://i.ytimg.com/vi/mOmkpoS4Bgg/maxresdefault.jpg",
    video: { kind: "youtube", href: "https://www.youtube.com/watch?v=mOmkpoS4Bgg", youtubeId: "mOmkpoS4Bgg" },
    tags: ["Freelance", "IT jobs", "Salary", "Philippines"],
    body: [
      { type: "p", text: "\"Freelance or IT job?\" My students ask this almost every week. So I counted 100 freelance IT posts from foreign clients and 100 IT job ads in the Philippines, with the same mix of roles on both sides, and scored them in five rounds." },
      { type: "h", text: "Key findings" },
      { type: "list", items: [
        "Median posted pay: ₱89,696 a month for freelance posts vs ₱55,000 for job ads.",
        "The biggest gap is in support: ₱76,440 freelance vs ₱30,000 in job ads.",
        "At senior level the two are almost the same: ₱127,400 vs ₱117,500.",
        "Entry doors are equally narrow: 8 of 100 freelance posts vs about 7 in 100 job ads with pay are entry level.",
        "Final score: Job 2, Freelance 1, 2 ties. For most people it is job first, then freelance.",
      ] },
      { type: "table", caption: "Table 1. Median posted pay per month (₱)", head: ["Group", "Freelance (OnlineJobs.ph)", "Job ads (JobStreet PH)"], rows: [
        ["All 100 posts", "89,696", "55,000"],
        ["Support roles", "76,440", "30,000"],
        ["Senior titles", "127,400", "117,500"],
      ], note: "Check on the job side: my random 100 ads give ₱55,000; all 976 live ads with pay give ₱60,000." },
      { type: "table", caption: "Table 2. The five rounds", head: ["Round", "Winner", "The numbers"], rows: [
        ["1. Pay", "Freelance", "Median ₱89,696 vs ₱55,000"],
        ["2. The door (entry level)", "Tie", "8 of 100 freelance posts vs 110 of 1,469 job ads (about 7 in 100)"],
        ["3. Who pays SSS, PhilHealth, Pag-IBIG, tax", "Job", "Only 22 of 100 freelance posts mention any benefit"],
        ["4. Your time", "Tie", "39 of 100 freelance posts name a US time zone or night shift"],
        ["5. Getting paid", "Job", "69 of 100 pay in US dollars, 33 by the hour; 161 of 305 IT posts hid or blurred the pay"],
      ] },
      { type: "h", text: "Why freelance pay looks higher than it is" },
      { type: "p", text: "A freelancer pays the full SSS, PhilHealth, and Pag-IBIG contributions, has no legal 13th month pay, and files their own income tax, while an employer shares these costs and withholds tax for an employee. The BIR 8% income tax option for self-employed people can lower the tax side. Converting dollars also costs money: PayPal charges 3.0% for payments received and converted. And hourly pay is smaller than it sounds: US$4 an hour x 160 hours x ₱63.70 is ₱40,768 a month." },
      { type: "h", text: "So which one?" },
      { type: "p", text: "Freelance pays more in the middle of a career, not at the start. A job gives a beginner benefits, steady pay, and the experience that freelance clients later pay for. For most students, the path is a job first, then freelance once you have skills a foreign client will pay a premium for." },
    ],
    method: [
      "Freelance side: OnlineJobs.ph only, a Philippine job board where foreign clients hire Filipinos directly. The 100 newest IT posts with clear full-time pay, posted July 30 to November 27, 2026, each opened on November 27, 2026.",
      "Job side: JobStreet Philippines, 100 IT job ads with peso pay picked at random from 976 live on November 24, 2026.",
      "Same role mix on both sides: 33 support, 34 developer, 25 sysadmin, network, and security, 8 QA and data.",
      "Pay rules: a range counts as its midpoint, hourly x 160 hours, yearly / 12. Dollars converted at the BSP reference rate of November 27, 2026 (₱63.70 per US$1).",
      "Medians, not averages, so one big post does not move the result.",
      "Full-text counts (time zone, entry level, benefits) are keyword counts from each post, opened one by one.",
      "Posted pay, not actual offers. A small sample (100 vs 100, one site each): it shows the direction, not the final answer. No Upwork or other global sites.",
      "I am an IT teacher, not a recruiter or an accountant, and not a full-time freelancer (2 clients ever).",
    ],
    sources: [
      { text: "OnlineJobs.ph, 100 newest IT posts with clear full-time pay, posted July 30 to November 27, 2026 (author's count).", url: "https://www.onlinejobs.ph" },
      { text: "JobStreet Philippines, 100 IT job ads with peso pay (random from 976) and 110 entry-level ads of 1,469 with pay, live November 24, 2026 (author's count)." },
      { text: "Bangko Sentral ng Pilipinas, Reference Exchange Rate Bulletin, November 27, 2026 (₱63.700 per US$1).", url: "https://www.bsp.gov.ph/SitePages/Statistics/ExchangeRate.aspx" },
      { text: "Social Security System, contribution table, 15% (employer 10%, employee 5%), SSS Circular 2024-006.", url: "https://www.sss.gov.ph" },
      { text: "PhilHealth Advisory PA2025-0002, 5% premium.", url: "https://www.philhealth.gov.ph/advisories/2025/PA2025-0002.pdf" },
      { text: "Pag-IBIG Fund Circular 460 (February 2024): employee 2%, employer 2%." },
      { text: "Presidential Decree 851 (13th month pay)." },
      { text: "Bureau of Internal Revenue, 8% income tax option for self-employed (TRAIN law, RR 8-2018)." },
      { text: "PayPal Philippines consumer fees, checked November 28, 2026 (3.0% for payments received and converted)." },
    ],
    dataset: {
      name: "Freelance vs IT Job Ads in the Philippines, November 2026",
      description: "Median posted monthly pay and post-level counts (entry level, benefits, time zone, currency, hidden pay) for 100 OnlineJobs.ph freelance IT posts and 100 JobStreet Philippines IT job ads with the same role mix.",
      csv: "/data/ph-freelance-vs-job-2026-11.csv",
      collected: "2026-11-27",
      size: "200 posts (100 vs 100)",
    },
  },
{
    slug: "what-is-bsit-philippines-2026",
    title: "What Is BSIT? The Course Explained with CHED Rules and 1,469 Job Ads (Philippines, 2026)",
    date: "2026-11-28",
    category: "Research",
    excerpt:
      "What CHED actually requires in BSIT, how much math it really has, and what the job ads say: 73.6% of IT job ads with pay in the Philippines are outside the developer category.",
    cover: "https://i.ytimg.com/vi/53fpopulFgM/maxresdefault.jpg",
    video: { kind: "youtube", href: "https://www.youtube.com/watch?v=53fpopulFgM", youtubeId: "53fpopulFgM" },
    tags: ["BSIT", "CHED", "College course", "Philippines"],
    body: [
      { type: "p", text: "Many senior high students think IT is all coding and math. The CHED rules and the job ads say otherwise. This post explains what BSIT is by the official standard, what you study, how much math it has, and which IT jobs actually hire." },
      { type: "h", text: "Key findings" },
      { type: "list", items: [
        "CHED CMO No. 25, s. 2015 is still the BSIT standard: a minimum of 146 units, with 0 additional math units for BSIT (BSCS has 3).",
        "OJT is at least 486 hours, and students start it after finishing 70% of their units.",
        "Schools add more than the minimum: 156 units at LPU Laguna and 161 at the University of Cebu (SY 2024-2025).",
        "73.6% of IT job ads with pay (1,081 of 1,469) on JobStreet Philippines are outside the developer category (November 24, 2026).",
        "Help desk is the biggest entry door: 52 of 121 entry-level IT ads with pay, median ₱24,000 a month.",
      ] },
      { type: "h", text: "What BSIT is, by the CHED standard" },
      { type: "table", caption: "Table 1. BSIT by the numbers (CHED minimum and two school programs)", head: ["Item", "Value", "Source"], rows: [
        ["Minimum total units (CHED)", "146", "CMO No. 25, s. 2015"],
        ["Additional math units, BSIT", "0", "CMO No. 25, s. 2015"],
        ["Additional math units, BSCS (for comparison)", "3", "CMO No. 25, s. 2015"],
        ["Minimum OJT hours", "486", "CMO No. 25, s. 2015"],
        ["When OJT starts", "After 70% of units", "CMO No. 25, s. 2015"],
        ["Total units, LPU Laguna", "156", "LPU Laguna BSIT program page"],
        ["Total units, University of Cebu", "161", "UC BSIT prospectus, SY 2024-2025"],
      ], note: "The CHED numbers are minimums; every school adds its own subjects." },
      { type: "h", text: "The five branches of IT, and what they pay" },
      { type: "p", text: "IT has five main branches: support, networking, security, data, and development. Only one of them is mostly coding. In the job ads, most IT work is not developer work: 1,081 of 1,469 IT job ads with pay (73.6%) are outside JobStreet's developer category. That is a job category, not a claim that these jobs never touch code." },
      { type: "table", caption: "Table 2. Posted monthly pay by branch (JobStreet Philippines salary insights, middle range, all levels)", head: ["Branch (example role)", "Middle range (₱/month)"], rows: [
        ["Support (IT support)", "22,000 to 30,000"],
        ["Data (data analyst)", "33,000 to 43,000"],
        ["Development (web developer)", "35,000 to 45,000"],
        ["Security (security analyst)", "40,000 to 50,000"],
        ["Networking (network administrator)", "48,000 to 58,000"],
      ], note: "Refreshed November 1, 2026. Posted pay, all levels, not actual offers. Fresh graduates start lower than these ranges." },
      { type: "h", text: "Where fresh graduates actually start" },
      { type: "p", text: "Among 121 entry-level IT job ads that showed pay on November 24, 2026, 52 were help desk roles, with a median of ₱24,000 a month. Help desk is the widest door into IT, and it leads to the other branches with experience." },
      { type: "h", text: "What AI changes" },
      { type: "p", text: "The ILO estimates that 12.7 million jobs in the Philippines have some exposure to generative AI, but only 3.6% of jobs are in the highest exposure group. Exposure means AI can do some tasks of a job, not that the job disappears. A simple way to think about today's AI: at its core it predicts the next word, and it is also trained to reason, use tools, and run multi-step tasks." },
    ],
    method: [
      "Curriculum: CHED Memorandum Order No. 25, s. 2015, the policy standard for BSCS, BSIS, and BSIT, read directly. These are minimums.",
      "School programs: LPU Laguna's BSIT program page and the University of Cebu BSIT prospectus (SY 2024-2025).",
      "Non-developer share: 1,469 IT job ads with peso pay on JobStreet Philippines, pulled November 24, 2026; 1,081 are outside JobStreet's developer subcategories. This is a job category count.",
      "Entry level: 121 entry-level IT ads with pay on the same day (title and experience filter); 52 are help desk. This filter is slightly wider than the one in the Posted Pay post (n = 110), so the medians differ a little.",
      "Pay by branch: JobStreet Philippines salary insights, refreshed November 1, 2026, middle range, all levels. Posted pay, not offers.",
      "I am an IT teacher, not CHED and not a recruiter. The numbers come from these sources; the reading is mine.",
    ],
    sources: [
      { text: "Commission on Higher Education, CMO No. 25, s. 2015 (Policies, Standards and Guidelines for BSCS, BSIS, and BSIT).", url: "https://legacy.ched.gov.ph/wp-content/uploads/2017/10/CMO-no.-25-s.-2015.pdf" },
      { text: "Lyceum of the Philippines University Laguna, BSIT program page.", url: "https://lpulaguna.edu.ph/academics/college-of-engineering-and-computer-studies-coecs/bachelor-of-science-in-information-technology/" },
      { text: "University of Cebu, BSIT prospectus, SY 2024-2025." },
      { text: "JobStreet Philippines, 1,469 IT job ads with pay, pulled November 24, 2026 (author's count)." },
      { text: "JobStreet Philippines, salary insights, refreshed November 1, 2026." },
      { text: "International Labour Organization, Generative AI and jobs in the Philippines (February 2026).", url: "https://www.ilo.org/publications/generative-ai-and-jobs-philippines-labour-market-exposure-and-policy" },
    ],
    dataset: {
      name: "BSIT Requirements and IT Job Ad Mix, Philippines, November 2026",
      description: "CHED minimum BSIT requirements, two school programs' unit totals, the developer vs non-developer split of IT job ads with pay, entry-level help desk counts and median, and posted pay ranges by IT branch.",
      csv: "/data/ph-bsit-and-it-job-mix-2026-11.csv",
      collected: "2026-11-24",
      size: "1,469 job ads + CHED CMO + 2 school programs",
    },
  },
  {
    slug: "it-jobs-ai-risk-tier-list-philippines-2026",
    title: "Will AI Replace IT Jobs? AI Risk Tier List Philippines 2026 (225 Job Ads)",
    date: "2026-11-26",
    category: "Research",
    excerpt:
      "I rated every duty line in 225 Philippine IT job ads and combined it with the ILO's exposure index to rank 15 IT jobs from S (safest from AI) to F (most exposed). Help desk is the safest; web developer is the most exposed.",
    cover: "https://i.ytimg.com/vi/2ES5yqJRsT8/maxresdefault.jpg",
    video: { kind: "youtube", href: "https://www.youtube.com/watch?v=2ES5yqJRsT8", youtubeId: "2ES5yqJRsT8" },
    tags: ["AI", "IT jobs", "Automation", "Philippines"],
    body: [
      { type: "p", text: "Will AI replace IT jobs in the Philippines? Instead of guessing, I read 225 real JobStreet Philippines ads (15 per job, 15 jobs), rated every duty line by how much of it AI can already do, and combined that with the ILO's global job exposure index." },
      { type: "h", text: "Key findings" },
      { type: "list", items: [
        "Safest (S tier): help desk / IT support and business analyst. Help desk had the most hands-on and people work: 46% of its duty lines.",
        "Most exposed (F tier): web developer and data analyst, with the highest task test scores on the board (61.9% and 63.9% AI-doable).",
        "32 of 225 ads (14%) already ask the worker to use or build with AI tools; web developer and UI/UX had the most (5 of 15 each).",
        "The ILO estimates 12.7 million Philippine jobs (27.7% of employment) have some generative AI exposure, but only 3.6% are in the highest exposure group.",
        "AI takes tasks, not whole jobs: exposed does not mean dead.",
      ] },
      { type: "table", caption: "Table 1. AI risk board, 15 IT jobs (S = safest, F = most exposed)", head: ["Tier", "Job", "ILO score", "AI-doable duty lines", "Hands-on / people lines", "Ads asking for AI", "Combined risk"], rows: [
        ["S", "Help desk / IT support", "0.47", "38.3%", "46%", "1/15", "4"],
        ["S", "Business analyst", "0.46", "42.5%", "42%", "1/15", "9"],
        ["A", "Cybersecurity", "0.49", "43.3%", "30%", "2/15", "21"],
        ["A", "SAP consultant", "0.49", "43.4%", "23%", "0/15", "21"],
        ["A", "Network engineer", "0.52", "39.1%", "31%", "0/15", "24"],
        ["A", "UI/UX", "0.49", "45.0%", "35%", "5/15", "24"],
        ["A", "Cloud / DevOps", "0.49", "45.3%", "20%", "2/15", "25"],
        ["A", "IT audit", "0.51", "46.3%", "32%", "1/15", "34"],
        ["B", "Sysadmin", "0.57", "37.9%", "33%", "1/15", "39"],
        ["C", "Technical support (BPO)", "0.58", "44.0%", "42%", "2/15", "55"],
        ["C", "Software developer", "0.53", "54.9%", "28%", "4/15", "58"],
        ["C", "Data engineer", "0.57", "48.3%", "17%", "3/15", "59"],
        ["D", "QA tester", "0.55", "55.7%", "23%", "3/15", "66"],
        ["F", "Data analyst", "0.56", "63.9%", "21%", "2/15", "86"],
        ["F", "Web developer", "0.60", "61.9%", "19%", "5/15", "96"],
      ], note: "Combined risk is a relative 0 to 100 index across these 15 jobs (higher = more exposed). ILO scores are global occupation scores (ILO WP 140); several job-to-occupation mappings are approximate." },
      { type: "h", text: "The twist" },
      { type: "p", text: "Help desk ranked near the bottom on pay in my tech jobs tier list, yet it is the safest from AI here. Its work is physical and personal: fixing hardware, site visits, outages, and helping people face to face. Web development, often seen as the safe, high-paying path, has the most duties AI can already do, which is why the junior web developer ads now ask for AI tools." },
      { type: "h", text: "What the wider data says" },
      { type: "list", items: [
        "ILO: the information and communication sector has 14.7% of its jobs in the top exposure group; administrative and support services (which include BPO) have 12.9%.",
        "IMF: 14% of Philippine workers are in jobs where AI may replace work (high exposure, low complementarity), and 22% where AI is more likely to help.",
        "DOLE-ILS: only 6% of surveyed Philippine firms reported job cuts linked to AI.",
        "IBPAP cut its 2028 IT-BPM headcount target to 1.85 to 2.14 million (from 2.5 million), citing AI among the reasons.",
      ] },
      { type: "h", text: "What to do now" },
      { type: "p", text: "Look at the tasks in the job you want, not just the title. Build the parts AI cannot do well: hands-on troubleshooting, working with people, owning outcomes, and judgment. And learn to use AI tools in that job, because the ads already ask for it." },
    ],
    method: [
      "15 job ads per job, 15 jobs, 225 ads in total, from JobStreet Philippines, posted in the last 31 days, pulled November 25, 2026.",
      "Every duty line in those ads was sorted into duty types, then rated 0 (hands-on, people, accountability), 1 (AI helps, a human signs off), or 2 (AI can do the bulk).",
      "Final score = half the ILO occupation exposure score + half the task test, equal weight, scaled to a relative 0 to 100 index.",
      "The ILO half is a global index of what AI can technically do, not a Philippines-only measure.",
      "The 0/1/2 ratings are the author's judgment; the ads are real. 15 ads per job is a small sample: the top (S) and bottom (F) are solid, the middle is softer.",
      "AI risk here means how much of a job's daily tasks AI can already do. It does not mean who gets fired.",
    ],
    sources: [
      { text: "International Labour Organization, Generative AI and jobs in the Philippines (February 2026).", url: "https://www.ilo.org/publications/generative-ai-and-jobs-philippines-labour-market-exposure-and-policy" },
      { text: "Gmyrek et al., ILO Working Paper 140, Generative AI and jobs: a refined global index of occupational exposure (2025).", url: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" },
      { text: "International Labour Organization, Will AI take Filipino jobs? (August 2026).", url: "https://www.ilo.org/resource/article/will-ai-take-filipino-jobs-answer-depends-what-we-do-now" },
      { text: "Cucio and Hennig, IMF Working Paper WP/25/43, Artificial Intelligence and the Philippine Labor Market (February 2025).", url: "https://www.imf.org/en/Publications/WP/Issues/2025/02/21/Artificial-Intelligence-and-the-Philippine-Labor-Market-Mapping-Occupational-Exposure-and-562171" },
      { text: "Philippine Institute for Development Studies, press release on the DOLE-ILS study on AI and jobs (May 12, 2026).", url: "https://pids.gov.ph/details/news/press-releases/ai-threatens-entry-level-jobs-exposes-ph-readiness-gaps-experts" },
      { text: "Philstar, \"IT-BPM industry lowers outlook\" (July 15, 2026).", url: "https://www.philstar.com/campus/sports/2026/07/15/2542137/it-bpm-industry-lowers-outlook" },
      { text: "JobStreet Philippines, 225 job ads (15 per job), posted in the last 31 days, pulled November 25, 2026 (author's count)." },
    ],
    dataset: {
      name: "AI Risk of 15 IT Jobs in Philippine Job Ads, November 2026",
      description: "For 15 IT jobs: ILO occupation exposure score, share of duty lines AI can already do (task test), share of hands-on or people lines, ads asking for AI tools, combined relative risk index, and tier.",
      csv: "/data/ph-it-jobs-ai-risk-2026-11.csv",
      collected: "2026-11-25",
      size: "225 job ads (15 jobs x 15 ads)",
    },
  },
  {
    slug: "bsit-to-cybersecurity-philippines-2026",
    title: "BSIT to Cybersecurity in the Philippines: 3 Side Doors (144 Security Job Ads, 2026)",
    date: "2026-11-21",
    category: "Research",
    excerpt:
      "Only 3 of 53 security job ads I read in full accept 0 to 1 year of experience. The way in for BSIT graduates is a side door: help desk, NOC, or the fraud desk.",
    cover: "https://i.ytimg.com/vi/suIg41XrHTw/maxresdefault.jpg",
    video: { kind: "youtube", href: "https://www.youtube.com/watch?v=suIg41XrHTw", youtubeId: "suIg41XrHTw" },
    tags: ["Cybersecurity", "BSIT", "SOC", "Philippines"],
    body: [
      { type: "p", text: "Is cybersecurity possible if you are taking BSIT? Yes, but rarely through the front door. I read real cybersecurity job ads on JobStreet Philippines to see what they ask for, and where a fresh graduate can actually get in." },
      { type: "h", text: "Key findings" },
      { type: "list", items: [
        "Only 3 of 53 non-senior security ads read in full accept 0 to 1 year of experience; 22 of 53 ask for 3 years or more.",
        "Of the top 180 \"cyber security\" results, 144 are real security jobs, and only 15 of those (10%) have an entry-level title.",
        "Only 27 of 144 real security ads (19%) show pay. Among 25 with peso pay, the median is ₱70,000 a month (range ₱29,000 to ₱175,000).",
        "The \"cyber security trainee\" search returns 46 ads, but 27 of them are help desk and IT support roles, and only 9 are real security jobs.",
        "The skill most asked for is networking (37 of 53, 70%). Security+ is the most-named cert (16 of 53); CCNA appears in none.",
      ] },
      { type: "h", text: "The wall" },
      { type: "p", text: "Security work protects systems that are already running, so most employers want people who have already run them. That is why almost every security ad asks for experience. The good news is that the experience they want can be built in jobs that do hire fresh graduates." },
      { type: "h", text: "The 3 side doors" },
      { type: "list", items: [
        "Help desk / IT support: the widest door. It teaches the systems, accounts, and incidents security work protects.",
        "NOC (network operations center): monitoring and incident response on networks, close to what a SOC does.",
        "The fraud desk (fraud and AML analyst): open to fresh graduates at about ₱25,000 to ₱35,000, and it trains you to spot attacks on people. The BSP reports that 76% of fraud losses come from social engineering, account takeover, and identity theft.",
      ] },
      { type: "p", text: "All three lead to the same room: the SOC (security operations center), and from there to engineering roles." },
      { type: "table", caption: "Table 1. The security pay ladder in the ads (JobStreet Philippines, November 2026)", head: ["Rung", "Example titles", "Pay seen (₱/month)"], rows: [
        ["Door: help desk, technician, IT assistant", "IT Staff, Jr. Technical Support, Computer Technician", "15,000 to 25,000"],
        ["Door next to cyber", "AML Compliance Analyst (fresh grads), Fraud Analyst", "21,000 to 35,000"],
        ["First security seat", "Cybersecurity Analyst, Technical Engineer (Cybersecurity)", "25,000 to 40,000"],
        ["SOC and security officer", "SOC Analyst, Cyber Security Officer", "40,000 to 55,000"],
        ["Engineer", "Cybersecurity Engineer, AppSec / pen test", "50,000 to 90,000"],
        ["Senior and specialist", "InfoSec Analyst III, Senior Security Engineer", "90,000 to 180,000"],
        ["Top seen", "Kubernetes Security Engineer, Tech Risk and Cyber Manager", "up to 200,000"],
      ], note: "Posted pay from ads that showed it; most security ads hide pay." },
      { type: "table", caption: "Table 2. What 53 non-senior security ads ask for", head: ["Requirement", "Ads", "Share"], rows: [
        ["Networking (TCP/IP, firewall, OSI)", "37", "70%"],
        ["An IT, CS, CpE, or related degree", "39", "74%"],
        ["SIEM", "19", "36%"],
        ["CompTIA Security+", "16", "30%"],
        ["Python or scripting", "15", "28%"],
        ["Linux", "13", "25%"],
        ["CISSP", "11", "21%"],
        ["CEH", "9", "17%"],
        ["CCNA", "0", "0%"],
      ] },
    ],
    method: [
      "JobStreet Philippines, November 2026 (counted by November 21, 2026). The \"cyber security\" search returned 1,812 results (1,334 posted in the last 31 days).",
      "The top 180 results were checked by title and subclass; 144 are real security jobs. Entry level means a junior, intern, trainee, associate, or L1 title.",
      "53 non-senior security ads were read in full for experience, skills, certifications, and degree asked.",
      "The \"cyber security trainee\" search: 46 unique ads, sorted by actual role.",
      "Pay: posted pay from ads that showed it, range midpoints; 25 security ads with peso pay for the median.",
      "I am an IT teacher, not a SOC analyst. This is a plan, not a promise: many ads still ask for 3 years.",
    ],
    sources: [
      { text: "JobStreet Philippines, \"cyber security\" and \"cyber security trainee\" searches, November 2026 (author's count)." },
      { text: "Bangko Sentral ng Pilipinas, fraud loss figures (76% from social engineering, account takeover, and identity theft), as reported by Philstar, February 2026." },
      { text: "DICT and TESDA free training programs (intakes change; check what is open)." },
    ],
    dataset: {
      name: "Cybersecurity Job Ads in the Philippines, November 2026",
      description: "Counts from JobStreet Philippines security job ads: real security jobs among the top results, entry-level titles, pay disclosure and median, experience asked, skills, certifications, and degrees named, plus the posted pay ladder.",
      csv: "/data/ph-cybersecurity-job-ads-2026-11.csv",
      collected: "2026-11-21",
      size: "144 security ads (53 read in full)",
    },
  },
];
