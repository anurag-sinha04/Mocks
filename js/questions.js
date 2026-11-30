/* ==========================================================================
   CLAT GK SECTION TEST — Current Affairs & General Knowledge  (js/questions.js)
   Exact CLAT GK pattern: passage-based MCQs, 28 questions, +1 / -0.25.
   Timer: 15 minutes.

   TO EDIT: change/add passages below. Each passage = { title, paras[], qs[] }.
   Each question = { q: 'question', o: [A, B, C, D], a: index of correct option (0-3) }.
   The number of questions and passage sizes are counted automatically.
   Optional: add  source: 'Extracted from ...'  inside a passage to print it under the passage.
   ========================================================================== */

export const EXAM_TITLE = 'CLAT GK SECTION TEST';
export const TOTAL_EXAM_SECONDS = 15 * 60; // 15 minutes

const GK_PASSAGES = [
  /* ------------------------------ PASSAGE 1 ------------------------------ */
  {
    title: 'Transgender Persons (Protection of Rights) Amendment Act, 2026',
    paras: [
      'The passage of legislation amending India’s legal framework for transgender persons has renewed debate over equality, personal autonomy and the State’s responsibility to protect marginalised communities. The changes have attracted attention because they seek to modify the framework through which legal recognition and certain statutory protections are provided. The Union government has defended the amendments as necessary to clarify eligibility, strengthen administrative verification and address concerns relating to exploitation and coercion. However, civil society organisations and legal experts have raised questions about their implications for individual autonomy, privacy and access to welfare benefits. Particular attention has been drawn to the relationship between administrative certification and the constitutional recognition of individual identity.',
      'The controversy also reflects broader questions about the role of the judiciary in protecting fundamental rights and Parliament’s authority to establish statutory procedures. India’s legal approach to gender identity has developed through judicial pronouncements, legislative interventions and institutional welfare measures. Each has contributed to the evolving relationship between constitutional guarantees and the practical recognition of marginalised communities.',
      'The recent amendments have consequently revived discussions about whether formal legal recognition should depend primarily on personal identification or administrative assessment. Their implementation will be closely examined in light of constitutional principles concerning equality, dignity, non-discrimination and personal liberty.'
    ],
    qs: [
      {
        q: 'The Transgender Persons (Protection of Rights) Amendment Act, 2026, amended which of the following principal legislations?',
        o: [
          'Transgender Persons (Protection of Rights) Act, 2018',
          'Transgender Persons (Protection of Rights) Act, 2019',
          'Transgender Persons (Protection of Rights) Act, 2020',
          'Transgender Persons (Protection of Rights) Act, 2021'
        ],
        a: 1
      },
      {
        q: 'Under the Transgender Persons (Protection of Rights) Amendment Act, 2026, which authority issues a transgender identity certificate after examining the recommendation of a designated medical board?',
        o: [
          'State Social Welfare Secretary',
          'Chief Medical Officer',
          'District Magistrate',
          'National Human Rights Commission'
        ],
        a: 2
      },
      {
        q: 'Which of the following Articles of the Indian Constitution guarantees equality before the law and equal protection of the laws, principles relevant to transgender persons’ constitutional rights?',
        o: ['Article 14', 'Article 15', 'Article 16', 'Article 19'],
        a: 0
      },
      {
        q: 'Who serves as the ex-officio Chairperson of the statutory National Council for Transgender Persons (NCTP)?',
        o: [
          'Secretary, Department of Health and Family Welfare',
          'Union Minister for Social Justice and Empowerment',
          'Chairperson of the National Human Rights Commission',
          'Cabinet Secretary to the Government of India'
        ],
        a: 1
      },
      {
        q: 'In Navtej Singh Johar v. Union of India (2018), the Supreme Court struck down Section 377 of the Indian Penal Code to the extent of consensual adult acts, primarily substituting which doctrine in place of popular morality?',
        o: [
          'Doctrine of Severability',
          'Doctrine of Territorial Nexus',
          'Doctrine of Pith and Substance',
          'Doctrine of Constitutional Morality'
        ],
        a: 3
      },
      {
        q: 'Which of the following correctly describes the principal change introduced by the Transgender Persons (Protection of Rights) Amendment Act, 2026, regarding the legal definition of a transgender person?',
        o: [
          'It expands recognition to all persons identifying outside traditional male and female categories, without further conditions.',
          'It retains the earlier definition while introducing a uniform age requirement for obtaining transgender identity certificates.',
          'It replaces the earlier broad definition with specified categories and excludes self-perceived gender identities from that definition.',
          'It removes distinctions between gender identity and sexual orientation by treating them as equivalent legal categories.'
        ],
        a: 2
      }
    ]
  },

  /* ------------------------------ PASSAGE 2 ------------------------------ */
  {
    title: 'Pax Silica',
    paras: [
      'The growing strategic importance of artificial intelligence and semiconductor technologies has prompted major economies to reconsider their dependence on concentrated global supply chains. Against this backdrop, a US-led initiative known as Pax Silica has emerged as an important platform for cooperation among countries seeking to strengthen economic security and technological resilience. The initiative reflects the increasing convergence of trade policy, industrial development and national security in an era of intensifying technological competition.',
      'The initiative seeks to promote cooperation among trusted partners across interconnected industries, including the extraction and processing of strategic resources, advanced manufacturing, digital infrastructure and emerging technologies. Its emphasis extends beyond individual products to the broader industrial ecosystem required to sustain innovation and technological competitiveness.',
      'For India, participation represents an opportunity to deepen international partnerships while expanding domestic capabilities in high-technology manufacturing. The initiative has attracted attention in the context of India’s efforts to strengthen its semiconductor industry, diversify imports of critical industrial inputs and attract investment into advanced technological sectors.',
      'The expanding coalition also raises broader questions about the future of economic globalisation. While advocates regard trusted supply-chain partnerships as a means of reducing strategic vulnerabilities, concerns remain that competing technology ecosystems could increase economic fragmentation and complicate cooperation between major powers.'
    ],
    qs: [
      {
        q: 'India formally joined the Pax Silica initiative in February 2026 on the sidelines of which of the following international events?',
        o: [
          'Global Partnership on Artificial Intelligence Summit',
          'India AI Impact Summit',
          'World Economic Forum Annual Meeting',
          'Global Technology Governance Summit'
        ],
        a: 1
      },
      {
        q: 'In the context of Pax Silica, consider the following pairs of countries and their major roles in the global semiconductor value chain:\n1. Taiwan — Advanced semiconductor fabrication\n2. Netherlands — Semiconductor lithography equipment\n3. Japan — Semiconductor materials and manufacturing equipment\n4. South Korea — Advanced memory-chip manufacturing\nWhich of the following code is correct?',
        o: ['1, 2 and 3 only', '1, 3 and 4 only', '2, 3 and 4 only', '1, 2, 3 and 4'],
        a: 3
      },
      {
        q: 'Which nation currently commands an overwhelming upstream chokepoint in the semiconductor supply chain by controlling nearly 70% of global rare earth extraction and approximately 90% of rare earth refining?',
        o: [
          'United States',
          'Australia',
          'People’s Republic of China',
          'Russian Federation'
        ],
        a: 2
      },
      {
        q: 'Which dedicated nodal agency was launched by the Government of India under the Ministry of Electronics and Information Technology (MeitY) to spearhead the ₹76,000-crore semiconductor incentive program?',
        o: [
          'National Semiconductor Taskforce (NST)',
          'India Semiconductor Mission (ISM)',
          'Bharat Chip Development Corporation (BCDC)',
          'Digital India Microelectronics Authority (DIMA)'
        ],
        a: 1
      },
      {
        q: 'Which of the following international organisations became a signatory to the Pax Silica Declaration during the second summit in June 2026?',
        o: [
          'European Union',
          'Association of Southeast Asian Nations',
          'African Union',
          'Gulf Cooperation Council'
        ],
        a: 0
      }
    ]
  },

  /* ------------------------------ PASSAGE 3 ------------------------------ */
  {
    title: 'UAPA',
    paras: [
      'India’s legal framework for addressing terrorism and activities threatening national sovereignty has evolved considerably through successive legislative amendments and judicial interpretations. At the centre of this framework is the Unlawful Activities (Prevention) Act (UAPA), which seeks to protect the country’s sovereignty, integrity and security while establishing special procedures for investigating and prosecuting specified offences.',
      'Over the decades, Parliament has expanded the legislation’s scope to address changing security challenges, including organised terrorist networks, financing mechanisms and threats extending beyond national boundaries. These changes have strengthened the powers of investigative agencies and enabled the government to take preventive measures against individuals and organisations suspected of involvement in terrorism.',
      'However, the legislation has also generated significant constitutional debate. Critics have expressed concerns about prolonged pre-trial detention, stringent bail restrictions and the possible implications of broad security-related provisions for civil liberties. Supporters maintain that special legal mechanisms are necessary to respond effectively to complex terrorist activities.',
      'The judiciary has played an important role in interpreting the legislation, particularly concerning the relationship between statutory restrictions and constitutional protections. Recent judicial decisions have examined the standards applicable to bail, procedural fairness and the right to a speedy trial.',
      'The continuing debate reflects the challenge of reconciling national security requirements with the principles of personal liberty, due process and the rule of law in a constitutional democracy.'
    ],
    qs: [
      {
        q: 'Which Constitutional Amendment Act added "reasonable restrictions" to the freedom of speech and expression [Article 19(2)] on the grounds of the "sovereignty and integrity of India," leading to the enactment of the UAPA in 1967?',
        o: [
          'First Constitutional Amendment Act, 1951',
          'Sixteenth Constitutional Amendment Act, 1963',
          'Forty-Second Constitutional Amendment Act, 1976',
          'Forty-Fourth Constitutional Amendment Act, 1978'
        ],
        a: 1
      },
      {
        q: 'Which specialized federal agency serves as the primary central investigative body empowered to investigate scheduled terror offenses under the UAPA across India without state consent?',
        o: [
          'Central Bureau of Investigation (CBI)',
          'Intelligence Bureau (IB)',
          'National Investigation Agency (NIA)',
          'Enforcement Directorate (ED)'
        ],
        a: 2
      },
      {
        q: 'Which organisation was added to the First Schedule of the UAPA as a terrorist organisation in September 2026?',
        o: [
          'Shahzad Bhatti Network',
          'United Liberation Front of Assam',
          'National Socialist Council of Nagaland',
          'Indian Mujahideen'
        ],
        a: 0
      },
      {
        q: 'Under the UAPA, a "terrorist act" is principally defined in:',
        o: ['Section 10', 'Section 13', 'Section 15', 'Section 35'],
        a: 2
      },
      {
        q: 'The Unlawful Activities (Prevention) Act was originally enacted in:',
        o: ['1950', '1962', '1967', '1971'],
        a: 2
      }
    ]
  },

  /* ------------------------------ PASSAGE 4 ------------------------------ */
  {
    title: 'Commonwealth Games',
    paras: [
      'Large multi-sport competitions are often presented as celebrations of athletic excellence and international friendship. Their significance, however, extends beyond medals and ceremonies. Such events raise questions about public expenditure, urban development, environmental responsibility and the long-term use of sporting infrastructure. A successful competition must therefore be evaluated not merely by what happens during its opening and closing ceremonies, but also by what remains after the spectators and athletes have departed.',
      'Recent experience has encouraged organisers to reconsider the assumption that every new edition must be larger and more expensive than the previous one. Existing stadiums, compact competition zones and a restricted sporting programme may reduce financial exposure and simplify administration. At the same time, reducing the number of events can affect participating teams differently because countries traditionally build expertise in different disciplines. A smaller programme may therefore alter the competitive balance even when the standard of performance remains high.',
      'The integration of para-athletes into the principal competition programme is another important feature of contemporary multi-sport events. It can provide greater visibility to para-sport and promote the idea that accessibility should form part of ordinary institutional planning rather than operate as a separate concern. Nevertheless, genuine inclusion requires more than adding medal events: transport, accommodation, broadcasting and venue design must also be accessible.',
      'Hosting rights also carry diplomatic and cultural value. A host can use sport to present its traditions to an international audience, strengthen tourism and encourage wider participation in physical activity. These benefits are not automatic. They depend on transparent governance, realistic budgeting and the conversion of temporary public attention into durable sporting opportunities. The central challenge is therefore to ensure that an international sporting spectacle produces a meaningful public legacy.'
    ],
    qs: [
      {
        q: 'What was the official numerical edition of the 2026 Commonwealth Games?',
        o: [
          'XXI Commonwealth Games',
          'XXII Commonwealth Games',
          'XXIII Commonwealth Games',
          'XXIV Commonwealth Games'
        ],
        a: 2
      },
      {
        q: 'India finished at which position in the final medal standings at Glasgow 2026?',
        o: ['Second', 'Third', 'Fourth', 'Fifth'],
        a: 2
      },
      {
        q: 'Which discipline contributed the highest number of gold medals to India’s Glasgow 2026 campaign?',
        o: ['Athletics', 'Weightlifting', 'Judo', 'Boxing'],
        a: 3
      },
      {
        q: 'Which of the following correctly gives the chronological evolution of the event’s official name?',
        o: [
          'British Empire Games → British Empire and Commonwealth Games → British Commonwealth Games → Commonwealth Games',
          'British Commonwealth Games → British Empire Games → Commonwealth Games → Commonwealth Nations Games',
          'Empire Sports Festival → British Games → Commonwealth Games → Commonwealth Sport Games',
          'British Empire Games → Commonwealth Games → British Commonwealth Games → Commonwealth Nations Games'
        ],
        a: 0
      },
      {
        q: 'The 2026 programme was notably smaller than earlier editions. Which group consists entirely of sports omitted from Glasgow 2026 despite appearing at Birmingham 2022?',
        o: [
          'Badminton, hockey, squash and table tennis',
          'Judo, athletics, swimming and cycling',
          'Weightlifting, judo, gymnastics and bowls',
          'Athletics, boxing, netball and swimming'
        ],
        a: 0
      },
      {
        q: 'Why was India ranked above Scotland even though both finished with 13 gold medals and 39 medals overall?',
        o: [
          'India had participated in more sports',
          'India had won more silver medals',
          'India had fewer athletes',
          'India had won the final medal event'
        ],
        a: 1
      }
    ]
  },

  /* ------------------------------ PASSAGE 5 ------------------------------ */
  {
    title: 'Public Honours — Padma Awards 2026',
    paras: [
      'Public honours occupy an unusual position in a constitutional democracy. They recognise achievement, yet they must avoid recreating social hierarchies based on hereditary privilege or official favour. A credible honours system therefore depends not only on the distinction of its recipients but also on the transparency, diversity and integrity of the selection process.',
      'The meaning of public service has also expanded over time. Contributions to national life may arise from scientific research, artistic practice, social reform, entrepreneurship, education, sport or the preservation of cultural traditions. Some forms of service attract immediate public attention, while others are performed for decades in remote communities with little institutional recognition. An inclusive awards system must be capable of identifying both kinds of contribution.',
      'The nomination process is consequently important. Allowing institutions and members of the public to recommend candidates may widen the field beyond familiar personalities. Yet wider participation does not eliminate the need for careful scrutiny. Selection bodies must assess the duration, impact and ethical character of a nominee’s work while resisting temporary popularity, political pressure and regional imbalance.',
      'Civilian honours also create constitutional questions. Recognition by the State may be legitimate, but it cannot become a permanent title attached to a person’s name in a manner inconsistent with civic equality. The value of an honour should arise from the service being recognised rather than from material privileges or social precedence.',
      'Ultimately, national awards are a form of public storytelling. They communicate which kinds of achievement a society considers worthy of remembrance. When recipients represent varied professions, regions and life experiences, the awards can broaden the public understanding of nation-building. Their legitimacy, however, depends upon maintaining the distinction between honouring service and manufacturing status.'
    ],
    qs: [
      {
        q: 'Which distribution of Padma Awards for 2026 is correct?',
        o: [
          '5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri',
          '5 Padma Vibhushan, 15 Padma Bhushan and 111 Padma Shri',
          '7 Padma Vibhushan, 13 Padma Bhushan and 111 Padma Shri',
          '3 Padma Vibhushan, 15 Padma Bhushan and 113 Padma Shri'
        ],
        a: 0
      },
      {
        q: 'Which of the following was awarded the Padma Vibhushan posthumously in 2026 for contributions in the field of art?',
        o: ['Piyush Pandey', 'Dharmendra Singh Deol', 'Shibu Soren', 'V. K. Malhotra'],
        a: 1
      },
      {
        q: 'Which of the following pairs is incorrectly matched in relation to the Padma Bhushan 2026?',
        o: [
          'Alka Yagnik — Art',
          'Mammootty — Art',
          'Uday Kotak — Trade and Industry',
          'Vijay Amritraj — Public Affairs'
        ],
        a: 3
      },
      {
        q: 'Which pair of cricketers was included among the Padma Shri awardees for 2026?',
        o: [
          'Rohit Sharma and Harmanpreet Kaur',
          'Virat Kohli and Smriti Mandhana',
          'Rohit Sharma and Mithali Raj',
          'Jasprit Bumrah and Harmanpreet Kaur'
        ],
        a: 0
      },
      {
        q: 'Which of the following gives the correct descending order of India’s civilian awards?',
        o: [
          'Bharat Ratna → Padma Vibhushan → Padma Bhushan → Padma Shri',
          'Padma Vibhushan → Bharat Ratna → Padma Bhushan → Padma Shri',
          'Bharat Ratna → Padma Bhushan → Padma Vibhushan → Padma Shri',
          'Padma Shri → Padma Bhushan → Padma Vibhushan → Bharat Ratna'
        ],
        a: 0
      },
      {
        q: 'Which constitutional provision is most relevant to the restriction on using Padma Awards as prefixes or suffixes to recipients’ names?',
        o: ['Article 14', 'Article 18', 'Article 21', 'Article 51A'],
        a: 1
      }
    ]
  }
];

/* ---------- Section blueprint (counted automatically from the passages) ---------- */
const TOTAL_Q = GK_PASSAGES.reduce((n, p) => n + p.qs.length, 0);

export const CLAT_SECTIONS = [
  {
    id: 'gk',
    name: 'Current Affairs & GK',
    shortName: 'Current Affairs & GK',
    startQ: 1,
    endQ: TOTAL_Q,
    count: TOTAL_Q,
    passageSizes: GK_PASSAGES.map((p) => p.qs.length)
  }
];

function buildQuestionBank() {
  const sec = CLAT_SECTIONS[0];
  const out = [];
  let n = 1;
  GK_PASSAGES.forEach((p, pi) => {
    const start = n, end = n + p.qs.length - 1;
    p.qs.forEach((item) => {
      out.push({
        id: n,
        sectionId: sec.id,
        sectionName: sec.name,
        passageId: `gk-p${pi + 1}`,
        passageIndex: pi + 1,
        passageTitle: p.title,
        passageRange: `Questions ${start}–${end}`,
        passageParagraphs: p.paras,
        passageSource: p.source || '',
        questionText: item.q,
        options: item.o,
        correctOption: item.a
      });
      n++;
    });
  });
  return out;
}

export const QUESTIONS = buildQuestionBank();