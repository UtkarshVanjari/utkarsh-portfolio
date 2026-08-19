import { portfolioKnowledge } from "@/lib/portfolioKnowledge";

export interface KnowledgeSection {
  heading: string;
  content: string;
}

export interface HistoryMessage {
  role: string;
  content: string;
}

/*
==================================================
KNOWLEDGE SECTION PARSER
==================================================
*/

function parseSections(
  raw: string
): KnowledgeSection[] {
  const sections: KnowledgeSection[] = [];

  const pattern =
    /={10,}\r?\n(.+?)\r?\n={10,}\r?\n([\s\S]*?)(?=\r?\n={10,}\r?\n.+?\r?\n={10,}\r?\n|$)/g;

  let match: RegExpExecArray | null;

  while (
    (match = pattern.exec(raw)) !== null
  ) {
    const heading =
      match[1].trim();

    const content =
      match[2].trim();

    if (
      heading &&
      content
    ) {
      sections.push({
        heading,
        content,
      });
    }
  }

  return sections;
}

let SECTIONS =
  parseSections(
    portfolioKnowledge
  );

/*
Safety fallback.

If the knowledge file does not follow
the expected section format, IRIS still
receives the complete knowledge base.
*/

if (SECTIONS.length < 5) {
  SECTIONS = [
    {
      heading:
        "FULL PORTFOLIO KNOWLEDGE",
      content:
        portfolioKnowledge,
    },
  ];
}

/*
==================================================
STOPWORDS
==================================================
*/

const STOPWORDS =
  new Set<string>([
    "a",
    "an",
    "the",
    "is",
    "are",
    "was",
    "were",
    "am",
    "be",
    "been",
    "being",
    "do",
    "does",
    "did",
    "of",
    "in",
    "on",
    "to",
    "for",
    "and",
    "or",
    "with",
    "about",
    "what",
    "which",
    "who",
    "whom",
    "that",
    "this",
    "these",
    "those",
    "tell",
    "me",
    "give",
    "can",
    "could",
    "would",
    "should",
    "please",
    "i",
    "you",
    "he",
    "she",
    "it",
    "they",
    "we",
    "his",
    "her",
    "him",
    "its",
    "my",
    "your",
    "have",
    "has",
    "had",
    "any",
    "some",
    "how",
    "where",
    "when",
    "why",
    "from",
    "at",
    "into",
    "about",
    "hai",
    "hain",
    "ka",
    "ki",
    "ke",
    "kya",
    "kaisa",
    "kaisi",
    "kaise",
    "se",
    "mein",
    "main",
    "mera",
    "mere",
    "meri",
    "uska",
    "uske",
    "uski",
    "tha",
    "thi",
    "the",
  ]);

/*
==================================================
SYNONYMS / TYPOS
==================================================
*/

const SYNONYM_MAP: Record<
  string,
  string[]
> = {
  exp: [
    "experience",
    "internship",
    "work",
  ],

  experince: [
    "experience",
    "internship",
    "work",
  ],

  experiance: [
    "experience",
    "internship",
    "work",
  ],

  experience: [
    "experience",
    "internship",
    "work",
  ],

  cert: [
    "certification",
    "certificate",
  ],

  certs: [
    "certification",
    "certificate",
  ],

  certificate: [
    "certification",
  ],

  certificates: [
    "certification",
  ],

  certifcate: [
    "certification",
  ],

  certification: [
    "certification",
    "certificate",
  ],

  intern: [
    "internship",
    "experience",
  ],

  intership: [
    "internship",
    "experience",
  ],

  internsip: [
    "internship",
    "experience",
  ],

  internship: [
    "internship",
    "maharashtra",
    "cyber",
    "ghansoli",
    "experience",
    "physical",
    "in-person",
    "onsite",
  ],

  ghansoli: [
    "ghansoli",
    "maharashtra",
    "cyber",
    "internship",
  ],

  maharashtra: [
    "maharashtra",
    "cyber",
    "ghansoli",
    "internship",
  ],

  cyber: [
    "cybersecurity",
    "maharashtra",
    "cyber",
  ],

  cybersecurty: [
    "cybersecurity",
  ],

  cybersecurity: [
    "cybersecurity",
    "security",
  ],

  physical: [
    "physical",
    "in-person",
    "onsite",
    "internship",
    "ghansoli",
  ],

  virtual: [
    "virtual",
    "online",
    "remote",
  ],

  online: [
    "online",
    "virtual",
    "remote",
  ],

  remote: [
    "remote",
    "virtual",
    "online",
  ],

  onsite: [
    "onsite",
    "physical",
    "in-person",
  ],

  "in-person": [
    "physical",
    "onsite",
    "internship",
  ],

  badge: [
    "oracle",
    "badge",
  ],

  badges: [
    "oracle",
    "badge",
  ],

  oracle: [
    "oracle",
    "badge",
    "certification",
  ],

  soc: [
    "soc",
    "security",
    "monitoring",
    "blue",
  ],

  vapt: [
    "vulnerability",
    "penetration",
    "testing",
  ],

  pentest: [
    "penetration",
    "testing",
  ],

  pentesting: [
    "penetration",
    "testing",
  ],

  devsecop: [
    "devsecops",
  ],

  devsecops: [
    "devsecops",
    "docker",
    "kubernetes",
  ],

  cloud: [
    "cloud",
    "aws",
    "azure",
  ],

  azur: [
    "azure",
  ],

  kubrnetes: [
    "kubernetes",
  ],

  kubernetes: [
    "kubernetes",
    "container",
  ],

  ai: [
    "ai",
    "artificial",
    "intelligence",
  ],

  award: [
    "award",
    "achievement",
  ],

  awards: [
    "award",
    "achievement",
  ],

  achievement: [
    "achievement",
    "award",
  ],

  achievements: [
    "achievement",
    "award",
  ],

  degree: [
    "education",
    "degree",
  ],

  study: [
    "education",
    "degree",
  ],

  studying: [
    "education",
    "degree",
  ],

  hire: [
    "hire",
    "recruiter",
  ],

  recruiter: [
    "hire",
    "recruiter",
  ],

  contact: [
    "contact",
    "email",
    "linkedin",
    "github",
  ],

  aata: [
    "know",
    "knowledge",
    "skills",
  ],

  aati: [
    "know",
    "knowledge",
    "skills",
  ],

  jaanta: [
    "know",
    "knowledge",
    "skills",
  ],

  kiya: [
    "completed",
    "done",
    "experience",
  ],

  seekha: [
    "learn",
    "learned",
    "learning",
  ],
};

/*
==================================================
TOKENIZATION
==================================================
*/

function tokenize(
  text: string
): string[] {
  return text
    .toLowerCase()
    .replace(
      /[^a-z0-9\s-]/g,
      " "
    )
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 1 &&
        !STOPWORDS.has(word)
    );
}

function expandKeywords(
  words: string[]
): string[] {
  const expanded =
    new Set<string>();

  for (const word of words) {
    expanded.add(word);

    const synonyms =
      SYNONYM_MAP[word];

    if (synonyms) {
      for (const synonym of synonyms) {
        expanded.add(synonym);
      }
    }
  }

  return Array.from(
    expanded
  );
}

/*
==================================================
QUESTION TYPES
==================================================
*/

const BROAD_QUESTION_HINTS = [
  "tell me about",
  "who is utkarsh",
  "about utkarsh",
  "everything",
  "overview",
  "full profile",
  "complete profile",
  "his profile",
  "summary",
  "introduce",
  "introduction",
  "why should",
  "hire",
  "recruiter",
  "resume",
  "interesting",
];

const INTERNSHIP_HINTS = [
  "intern",
  "internship",
  "internship",
  "experience",
  "experince",
  "experiance",
  "ghansoli",
  "maharashtra cyber",
  "virtual",
  "physical",
  "online",
  "remote",
  "onsite",
  "in-person",
];

const ALWAYS_INCLUDE_HEADINGS = [
  "CORE IDENTITY",
  "DEFAULT INTRODUCTION",
];

const FALLBACK_HEADINGS = [
  "CYBERSECURITY PROFILE",
  "TECHNICAL SKILLS",
  "CAREER INTERESTS",
];

const MAX_CONTEXT_CHARS = 6000;

/*
==================================================
HELPERS
==================================================
*/

function findHeading(
  possibleNames: string[]
): KnowledgeSection | undefined {
  const normalizedNames =
    possibleNames.map(
      (name) =>
        name
          .toLowerCase()
          .trim()
    );

  return SECTIONS.find(
    (section) =>
      normalizedNames.includes(
        section.heading
          .toLowerCase()
          .trim()
      )
  );
}

function isInternshipQuestion(
  message: string
): boolean {
  const lower =
    message
      .toLowerCase()
      .trim();

  return INTERNSHIP_HINTS.some(
    (hint) =>
      lower.includes(hint)
  );
}

/*
==================================================
RETRIEVE KNOWLEDGE
==================================================
*/

export function retrieveKnowledge(
  message: string,
  history: HistoryMessage[] = []
): string {
  const lowerMsg =
    message
      .toLowerCase()
      .trim();

  const recentHistoryText =
    history
      .slice(-4)
      .map(
        (item) =>
          item.content
      )
      .join(" ");

  const combinedText =
    `${recentHistoryText} ${message}`;

  const queryWords =
    expandKeywords(
      tokenize(message)
    );

  const historyWords =
    expandKeywords(
      tokenize(
        recentHistoryText
      )
    );

  const isBroad =
    BROAD_QUESTION_HINTS.some(
      (hint) =>
        lowerMsg.includes(hint)
    ) ||
    message
      .trim()
      .split(/\s+/)
      .length <= 2;

  const internshipQuestion =
    isInternshipQuestion(
      combinedText
    );

  function scoreSection(
    section: KnowledgeSection
  ): number {
    const heading =
      section.heading.toLowerCase();

    const content =
      section.content.toLowerCase();

    const haystack =
      `${heading} ${content}`;

    let score = 0;

    /*
    Direct query words.
    */

    for (const word of queryWords) {
      if (
        haystack.includes(
          word
        )
      ) {
        score += 3;
      }
    }

    /*
    Recent conversation.
    */

    for (
      const word of historyWords
    ) {
      if (
        haystack.includes(
          word
        )
      ) {
        score += 1;
      }
    }

    /*
    Exact phrase.
    */

    if (
      lowerMsg.length > 4 &&
      haystack.includes(
        lowerMsg
      )
    ) {
      score += 8;
    }

    /*
    Strong internship relevance.
    */

    if (
      internshipQuestion
    ) {
      if (
        heading.includes(
          "intern"
        )
      ) {
        score += 20;
      }

      if (
        heading.includes(
          "experience"
        )
      ) {
        score += 15;
      }

      if (
        content.includes(
          "maharashtra cyber"
        )
      ) {
        score += 18;
      }

      if (
        content.includes(
          "ghansoli"
        )
      ) {
        score += 18;
      }

      if (
        content.includes(
          "physical"
        ) ||
        content.includes(
          "in-person"
        ) ||
        content.includes(
          "onsite"
        )
      ) {
        score += 20;
      }
    }

    /*
    Identity is always useful.
    */

    if (
      section.heading ===
      "CORE IDENTITY"
    ) {
      score += 2;
    }

    if (
      section.heading ===
      "DEFAULT INTRODUCTION"
    ) {
      score += 2;
    }

    return score;
  }

  const scored =
    SECTIONS
      .map(
        (section) => ({
          section,
          score:
            scoreSection(
              section
            ),
        })
      )
      .sort(
        (a, b) =>
          b.score -
          a.score
      );

  /*
  Broad questions need more context.
  Specific questions need focused context.
  */

  const topCount =
    isBroad
      ? 8
      : internshipQuestion
      ? 7
      : 5;

  const picked: KnowledgeSection[] =
    [];

  const pickedHeadings =
    new Set<string>();

  /*
  Always include identity.
  */

  for (
    const heading of
      ALWAYS_INCLUDE_HEADINGS
  ) {
    const section =
      findHeading([
        heading,
      ]);

    if (
      section &&
      !pickedHeadings.has(
        section.heading
      )
    ) {
      picked.push(
        section
      );

      pickedHeadings.add(
        section.heading
      );
    }
  }

  /*
  For internship questions, try to explicitly
  include internship / experience sections.
  */

  if (
    internshipQuestion
  ) {
    const internshipSections =
      SECTIONS.filter(
        (section) => {
          const heading =
            section.heading
              .toLowerCase();

          const content =
            section.content
              .toLowerCase();

          return (
            heading.includes(
              "intern"
            ) ||
            heading.includes(
              "experience"
            ) ||
            content.includes(
              "maharashtra cyber"
            ) ||
            content.includes(
              "ghansoli"
            )
          );
        }
      );

    for (
      const section of
        internshipSections
    ) {
      if (
        picked.length >=
        topCount
      ) {
        break;
      }

      if (
        !pickedHeadings.has(
          section.heading
        )
      ) {
        picked.push(
          section
        );

        pickedHeadings.add(
          section.heading
        );
      }
    }
  }

  /*
  Add highest scoring sections.
  */

  for (
    const item of scored
  ) {
    if (
      picked.length >=
      topCount
    ) {
      break;
    }

    if (
      item.score <= 0
    ) {
      continue;
    }

    if (
      pickedHeadings.has(
        item.section.heading
      )
    ) {
      continue;
    }

    picked.push(
      item.section
    );

    pickedHeadings.add(
      item.section.heading
    );
  }

  /*
  Fallback.
  */

  if (
    picked.length <=
    ALWAYS_INCLUDE_HEADINGS.length
  ) {
    for (
      const heading of
        FALLBACK_HEADINGS
    ) {
      const section =
        findHeading([
          heading,
        ]);

      if (
        section &&
        !pickedHeadings.has(
          section.heading
        )
      ) {
        picked.push(
          section
        );

        pickedHeadings.add(
          section.heading
        );
      }
    }
  }

  /*
  Build final context.
  */

  let context =
    picked
      .map(
        (section) =>
          `## ${section.heading}\n${section.content}`
      )
      .join("\n\n");

  /*
  IMPORTANT:
  If this is an internship question and the
  knowledge base has an explicit Maharashtra
  internship section, put it first.
  */

  if (
    internshipQuestion
  ) {
    const internshipRelevant =
      picked.filter(
        (section) => {
          const text =
            `${section.heading} ${section.content}`
              .toLowerCase();

          return (
            text.includes(
              "maharashtra cyber"
            ) ||
            text.includes(
              "ghansoli"
            ) ||
            text.includes(
              "internship"
            )
          );
        }
      );

    const otherSections =
      picked.filter(
        (section) =>
          !internshipRelevant.includes(
            section
          )
      );

    context =
      [
        ...internshipRelevant,
        ...otherSections,
      ]
        .map(
          (section) =>
            `## ${section.heading}\n${section.content}`
        )
        .join(
          "\n\n"
        );
  }

  /*
  Prevent an excessively large prompt.
  */

  if (
    context.length >
    MAX_CONTEXT_CHARS
  ) {
    context =
      context.slice(
        0,
        MAX_CONTEXT_CHARS
      ) +
      "\n\n...(context truncated)";
  }

  return context;
}