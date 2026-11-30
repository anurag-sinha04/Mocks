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
    title: 'Current Affairs — Constitutional & Legal Reforms',
    paras: [
      'On 21 September 2023, Parliament passed the Constitution (One Hundred and Sixth Amendment) Act, popularly called the Nari Shakti Vandan Adhiniyam. It reserves one-third of the seats in the Lok Sabha and the State Legislative Assemblies for women. The reservation will come into effect only after the next Census and the subsequent delimitation exercise, and it is to continue for fifteen years, subject to extension by Parliament. Seats reserved for Scheduled Castes and Scheduled Tribes will also have one-third of their number set aside for women belonging to those categories.',
      'In a separate reform, the Bharatiya Nyaya Sanhita, the Bharatiya Nagarik Suraksha Sanhita and the Bharatiya Sakshya Adhiniyam replaced the Indian Penal Code, the Code of Criminal Procedure and the Indian Evidence Act respectively, with effect from 1 July 2024. Among the notable changes, the new penal code introduced a specific offence of organised crime and a provision on mob lynching, and it replaced the offence of sedition with a differently worded provision concerning acts endangering the sovereignty, unity and integrity of India.'
    ],
    qs: [
      { q: 'The law that reserves one-third of seats for women in the Lok Sabha and State Assemblies was enacted as which Constitutional Amendment?',
        o: ['The 101st Amendment', 'The 104th Amendment', 'The 106th Amendment', 'The 108th Amendment'], a: 2 },
      { q: 'According to the passage, when will the women’s reservation come into effect?',
        o: ['Immediately after Presidential assent', 'After the next Census and the delimitation exercise', 'From the very next Lok Sabha election', 'After approval in a national referendum'], a: 1 },
      { q: 'Which of the following laws was replaced by the Bharatiya Nagarik Suraksha Sanhita?',
        o: ['The Indian Penal Code', 'The Indian Evidence Act', 'The Code of Civil Procedure', 'The Code of Criminal Procedure'], a: 3 },
      { q: 'Which of the following statements is consistent with the passage?',
        o: ['The reservation applies only to the Rajya Sabha.', 'The new criminal laws came into force on 1 January 2024.', 'The reservation is to last fifteen years unless Parliament extends it.', 'The Bharatiya Sakshya Adhiniyam replaced the Code of Criminal Procedure.'], a: 2 },
      { q: 'Which body is responsible for redrawing the boundaries of parliamentary and assembly constituencies in India?',
        o: ['The Law Commission', 'The Delimitation Commission', 'The Finance Commission', 'The Planning Commission'], a: 1 },
      { q: 'Under which Article of the Constitution does Parliament have the power to amend the Constitution?',
        o: ['Article 368', 'Article 352', 'Article 356', 'Article 370'], a: 0 }
    ]
  },

  /* ------------------------------ PASSAGE 2 ------------------------------ */
  {
    title: 'Current Affairs — Space Science & Technology',
    paras: [
      'India’s space programme reached a historic milestone on 23 August 2023 when the Vikram lander of Chandrayaan-3 touched down near the lunar south polar region. India thus became the fourth country to achieve a soft landing on the Moon and the first to do so near the south pole. The landing site was later named “Shiv Shakti Point”, and 23 August is now observed as National Space Day.',
      'On 2 September 2023, ISRO launched Aditya-L1, India’s first space-based solar observatory, which was placed in a halo orbit around the first Lagrange point of the Sun–Earth system in January 2024. ISRO’s human spaceflight mission, Gaganyaan, aims to demonstrate the capability to carry a crew to low Earth orbit and bring them back safely. Meanwhile, the Indian National Space Promotion and Authorisation Centre, known as IN-SPACe, has been set up to authorise and promote private-sector participation in space activities.'
    ],
    qs: [
      { q: 'India became which country in the world to achieve a soft landing on the Moon?',
        o: ['Third', 'Fourth', 'Fifth', 'Second'], a: 1 },
      { q: 'Aditya-L1, launched in September 2023, is best described as:',
        o: ['A navigation satellite', 'A lunar rover', 'A crew module for Gaganyaan', 'India’s first space-based solar observatory'], a: 3 },
      { q: 'National Space Day in India is observed on:',
        o: ['2 September', '26 August', '23 August', '15 August'], a: 2 },
      { q: 'Which organisation has been set up to authorise and promote private-sector participation in space activities?',
        o: ['Antrix Corporation', 'IN-SPACe', 'Defence Space Agency', 'ISRO Satellite Centre'], a: 1 },
      { q: 'Aditya-L1 was placed in orbit around the first Lagrange point of which system?',
        o: ['The Earth–Moon system', 'The Mars–Jupiter system', 'The Sun–Earth system', 'The Moon–Sun system'], a: 2 },
      { q: 'The primary aim of the Gaganyaan mission is to:',
        o: ['Land a rover on Mars', 'Establish a permanent lunar base', 'Launch a solar probe', 'Carry a crew to low Earth orbit and return them safely'], a: 3 }
    ]
  },

  /* ------------------------------ PASSAGE 3 ------------------------------ */
  {
    title: 'Current Affairs — International Relations & Climate Diplomacy',
    paras: [
      'In September 2023, India hosted the G20 Leaders’ Summit in New Delhi under the theme “One Earth, One Family, One Future”. The grouping admitted the African Union as a permanent member, and leaders announced the India–Middle East–Europe Economic Corridor, a proposed network of rail and shipping links intended to strengthen trade and energy connectivity. In January 2024, BRICS expanded beyond its original five members, namely Brazil, Russia, India, China and South Africa, by admitting Egypt, Ethiopia, Iran and the United Arab Emirates.',
      'On the climate front, COP28 at Dubai in 2023 operationalised the Loss and Damage Fund for vulnerable countries and concluded with a call for transitioning away from fossil fuels in energy systems. COP29 at Baku in 2024 agreed on a new collective financing goal of at least 300 billion dollars a year by 2035 for developing countries.'
    ],
    qs: [
      { q: 'What was the theme of India’s G20 presidency in 2023?',
        o: ['Sustainable Planet, Shared Prosperity', 'Inclusive Growth for All', 'One Earth, One Family, One Future', 'Global Growth, Shared Future'], a: 2 },
      { q: 'Which of the following became a permanent member of the G20 at the New Delhi Summit?',
        o: ['ASEAN', 'SAARC', 'OPEC', 'The African Union'], a: 3 },
      { q: 'Which of the following was NOT one of the original five BRICS members?',
        o: ['Brazil', 'South Africa', 'Egypt', 'India'], a: 2 },
      { q: 'The India–Middle East–Europe Economic Corridor is intended to:',
        o: ['Strengthen trade and energy connectivity through rail and shipping links', 'Introduce a common currency among G20 members', 'Create a joint military alliance among participating countries', 'Establish a tariff-free agreement among BRICS members'], a: 0 },
      { q: 'At which conference of the parties was the Loss and Damage Fund operationalised, according to the passage?',
        o: ['COP26 at Glasgow', 'COP27 at Sharm el-Sheikh', 'COP28 at Dubai', 'COP29 at Baku'], a: 2 },
      { q: 'What new collective financing goal was agreed at COP29 for developing countries?',
        o: ['100 billion dollars a year by 2025', '300 billion dollars a year by 2035', '500 billion dollars a year by 2030', '1 trillion dollars a year by 2040'], a: 1 }
    ]
  },

  /* ------------------------------ PASSAGE 4 ------------------------------ */
  {
    title: 'Current Affairs — Honours, Awards & Sports',
    paras: [
      'In early 2024, the Government of India announced the Bharat Ratna, the country’s highest civilian honour, for five persons: former Bihar Chief Minister Karpoori Thakur, former Deputy Prime Minister L.K. Advani, former Prime Ministers P.V. Narasimha Rao and Chaudhary Charan Singh, and the agricultural scientist M.S. Swaminathan.',
      'At the Paris Olympics of 2024, India won six medals, including a silver in javelin throw by Neeraj Chopra and two bronze medals by shooter Manu Bhaker, who became the first Indian woman to win an Olympic medal in shooting. India also won the ICC Men’s T20 World Cup in June 2024 by defeating South Africa in the final at Barbados. Internationally, the Nobel Peace Prize of 2023 was awarded to the imprisoned Iranian activist Narges Mohammadi for her fight against the oppression of women in Iran.'
    ],
    qs: [
      { q: 'The Bharat Ratna is:',
        o: ['The Padma Vibhushan', 'The Padma Bhushan', 'The highest civilian honour of India', 'A gallantry award given by the President'], a: 2 },
      { q: 'Who became the first Indian woman to win an Olympic medal in shooting?',
        o: ['Manu Bhaker', 'Avani Lekhara', 'Mary Kom', 'P.V. Sindhu'], a: 0 },
      { q: 'Which of the following is NOT among the 2024 Bharat Ratna recipients mentioned in the passage?',
        o: ['Karpoori Thakur', 'M.S. Swaminathan', 'Atal Bihari Vajpayee', 'Chaudhary Charan Singh'], a: 2 },
      { q: 'Against which team did India win the final of the ICC Men’s T20 World Cup in June 2024?',
        o: ['England', 'South Africa', 'Australia', 'New Zealand'], a: 1 },
      { q: 'The Nobel Peace Prize of 2023 was awarded to:',
        o: ['Narges Mohammadi', 'Maria Ressa', 'Ales Bialiatski', 'Abiy Ahmed'], a: 0 }
    ]
  },

  /* ------------------------------ PASSAGE 5 ------------------------------ */
  {
    title: 'Current Affairs — Economy, Digital Governance & Rights',
    paras: [
      'The Unified Payments Interface, launched by the National Payments Corporation of India, has become the backbone of digital retail payments in the country and has been extended to several foreign countries, including Singapore, the United Arab Emirates and France. The Digital Personal Data Protection Act, 2023 provides for the processing of digital personal data in a manner that recognises both the right of individuals to protect their personal data and the need to process such data for lawful purposes.',
      'The Reserve Bank of India, which began operations in 1935 under the Reserve Bank of India Act, 1934, acts as the central bank and regulates monetary policy through instruments such as the repo rate. The Goods and Services Tax, rolled out on 1 July 2017, is administered with the help of the GST Council, a constitutional body chaired by the Union Finance Minister. The Supreme Court, in its 2017 judgment in Justice K.S. Puttaswamy v. Union of India, held that the right to privacy is a fundamental right under Article 21.'
    ],
    qs: [
      { q: 'The Unified Payments Interface (UPI) was launched by:',
        o: ['SEBI', 'The Reserve Bank of India', 'NABARD', 'The National Payments Corporation of India'], a: 3 },
      { q: 'The GST Council is chaired by:',
        o: ['The Prime Minister', 'The Governor of the RBI', 'The Union Finance Minister', 'The Attorney General of India'], a: 2 },
      { q: 'In Justice K.S. Puttaswamy v. Union of India (2017), the right to privacy was held to be protected under which Article?',
        o: ['Article 19', 'Article 21', 'Article 25', 'Article 32'], a: 1 },
      { q: 'Under which law was the Reserve Bank of India established?',
        o: ['The Banking Regulation Act, 1949', 'The Companies Act, 1956', 'The Foreign Exchange Management Act, 1999', 'The Reserve Bank of India Act, 1934'], a: 3 },
      { q: 'On which date was the Goods and Services Tax rolled out in India?',
        o: ['1 April 2017', '15 August 2017', '1 July 2017', '1 January 2018'], a: 2 }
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
