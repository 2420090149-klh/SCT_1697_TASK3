export const quizData = {
  science: [
    {
      id: "sci_1",
      type: "single",
      question: "Which element is the most abundant in Earth's atmosphere?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      answer: "Nitrogen",
      hint: "It makes up about 78% of the air we breathe.",
      explanation: "Nitrogen is the most abundant gas in Earth's atmosphere, accounting for approximately 78.08%. Oxygen is second at about 20.95%."
    },
    {
      id: "sci_2",
      type: "multi",
      question: "Select all of the following elements that are Noble Gases:",
      options: ["Helium", "Nitrogen", "Neon", "Chlorine", "Argon", "Oxygen"],
      answer: ["Helium", "Neon", "Argon"],
      hint: "They are located in Group 18 of the periodic table and are highly unreactive.",
      explanation: "Helium, Neon, and Argon are Noble Gases (Group 18). Nitrogen and Oxygen are diatomic nonmetals, and Chlorine is a Halogen."
    },
    {
      id: "sci_3",
      type: "blank",
      question: "What is the common chemical formula for water?",
      answer: ["H2O", "h2o", "H₂O"],
      hint: "It consists of two hydrogen atoms and one oxygen atom.",
      explanation: "Water is represented by the chemical formula H2O (or H₂O), denoting hydrogen monoxide."
    },
    {
      id: "sci_4",
      type: "boolean",
      question: "Sound waves travel faster in water than they do in air.",
      options: ["True", "False"],
      answer: "True",
      hint: "Sound travels faster in denser mediums because particles are closer together.",
      explanation: "Sound travels about 4.3 times faster in water (approx 1,480 m/s) than in air (approx 343 m/s) due to the greater density and elasticity of water."
    },
    {
      id: "sci_5",
      type: "single",
      question: "What is the primary unit of heredity in living organisms?",
      options: ["Chromosome", "Gene", "Codon", "Amino Acid"],
      answer: "Gene",
      hint: "It is a sequence of DNA that encodes a specific functional molecule.",
      explanation: "A gene is the basic physical and functional unit of heredity. Genes are made up of DNA."
    }
  ],
  tech: [
    {
      id: "tech_1",
      type: "single",
      question: "Who is widely considered to be the father of modern computer science?",
      options: ["Bill Gates", "Steve Jobs", "Alan Turing", "Charles Babbage"],
      answer: "Alan Turing",
      hint: "He cracked the Enigma code during World War II and conceptualized the Turing Machine.",
      explanation: "Alan Turing formulated the concepts of algorithm and computation with the Turing machine, laying the foundations for modern computer science."
    },
    {
      id: "tech_2",
      type: "multi",
      question: "Which of the following are generally compiled languages (rather than purely interpreted)?",
      options: ["Python", "Rust", "JavaScript", "Go", "PHP", "C++"],
      answer: ["Rust", "Go", "C++"],
      hint: "Compiled languages translate code directly to machine code before execution, whereas languages like Python use an interpreter.",
      explanation: "Rust, Go, and C++ are compiled languages. Python, JavaScript, and PHP are typically interpreted or run via a virtual machine/JIT compiler."
    },
    {
      id: "tech_3",
      type: "blank",
      question: "What does the abbreviation 'CPU' stand for?",
      answer: ["Central Processing Unit", "central processing unit"],
      hint: "It acts as the primary 'brain' of a computer, executing instructions.",
      explanation: "CPU stands for Central Processing Unit. It carries out the instructions of a computer program by performing basic arithmetic, logical, and input/output operations."
    },
    {
      id: "tech_4",
      type: "boolean",
      question: "HTTP is a secure, encrypted communication protocol, whereas HTTPS is unencrypted.",
      options: ["True", "False"],
      answer: "False",
      hint: "The 'S' at the end of the acronym stands for something crucial to security.",
      explanation: "False. HTTP is unencrypted and insecure. HTTPS (Hypertext Transfer Protocol Secure) uses TLS/SSL to encrypt communications for safety."
    },
    {
      id: "tech_5",
      type: "multi",
      question: "Which of the following are relational database management systems (RDBMS)?",
      options: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite"],
      answer: ["PostgreSQL", "MySQL", "SQLite"],
      hint: "Relational databases use tables, rows, and SQL. MongoDB is document-based, and Redis is a key-value store.",
      explanation: "PostgreSQL, MySQL, and SQLite are SQL-based Relational Database Management Systems. MongoDB (NoSQL document) and Redis (in-memory key-value) are non-relational."
    }
  ],
  geography: [
    {
      id: "geo_1",
      type: "single",
      question: "Which river is widely recognized as the longest in the world?",
      options: ["Amazon River", "Yangtze River", "Mississippi River", "Nile River"],
      answer: "Nile River",
      hint: "It flows northwards through northeastern Africa into the Mediterranean.",
      explanation: "The Nile River is traditionally considered the longest river in the world, stretching 6,650 kilometers. The Amazon is the largest by water volume."
    },
    {
      id: "geo_2",
      type: "multi",
      question: "Which of the following countries share a direct land border with Germany?",
      options: ["France", "Italy", "Poland", "Spain", "Austria", "United Kingdom"],
      answer: ["France", "Poland", "Austria"],
      hint: "Germany shares borders with nine European nations. Italy, Spain, and the UK are not among them.",
      explanation: "Germany borders France (West), Poland (East), and Austria (South). It does not share a land border with Italy, Spain, or the UK."
    },
    {
      id: "geo_3",
      type: "blank",
      question: "What is the capital city of Japan?",
      answer: ["Tokyo", "tokyo"],
      hint: "It is the world's most populous metropolitan area.",
      explanation: "Tokyo is the capital city of Japan, serving as the seat of the Japanese Emperor and government."
    },
    {
      id: "geo_4",
      type: "boolean",
      question: "Australia is both a sovereign country and an entire geographical continent.",
      options: ["True", "False"],
      answer: "True",
      hint: "It is often referred to as the 'island continent'.",
      explanation: "True. Australia is unique as it is the only nation that governs an entire continent, along with surrounding islands."
    },
    {
      id: "geo_5",
      type: "single",
      question: "Which is the deepest known trench in the world's oceans?",
      options: ["Java Trench", "Puerto Rico Trench", "Mariana Trench", "Sunda Trench"],
      answer: "Mariana Trench",
      hint: "Its deepest point is known as Challenger Deep, plunging nearly 11 kilometers.",
      explanation: "The Mariana Trench, located in the western Pacific Ocean, is the deepest trench on Earth. Challenger Deep reaches a depth of approximately 10,994 meters."
    }
  ],
  history: [
    {
      id: "hist_1",
      type: "single",
      question: "In which year did World War II officially come to an end?",
      options: ["1918", "1939", "1945", "1953"],
      answer: "1945",
      hint: "It concluded shortly after the surrender of Germany in May and Japan in September.",
      explanation: "World War II officially ended in 1945 with the formal signing of surrender documents aboard the USS Missouri on September 2."
    },
    {
      id: "hist_2",
      type: "multi",
      question: "Which of the following are considered wonders of the Ancient World?",
      options: ["Eiffel Tower", "Hanging Gardens of Babylon", "Great Pyramid of Giza", "Colosseum", "Lighthouse of Alexandria"],
      answer: ["Hanging Gardens of Babylon", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
      hint: "Only one of the ancient wonders still stands today. The Colosseum and Eiffel Tower are of Roman and modern eras respectively.",
      explanation: "The Hanging Gardens of Babylon, Great Pyramid of Giza, and Lighthouse of Alexandria are classic Ancient Wonders. The Colosseum is a Roman monument, and the Eiffel Tower was built in 1889."
    },
    {
      id: "hist_3",
      type: "blank",
      question: "Who was the first President of the United States?",
      answer: ["George Washington", "george washington", "Washington", "washington"],
      hint: "His face is on the one-dollar bill and he led the Continental Army.",
      explanation: "George Washington served as the first President of the United States from 1789 to 1797."
    },
    {
      id: "hist_4",
      type: "boolean",
      question: "The Magna Carta was signed by King John in the year 1215.",
      options: ["True", "False"],
      answer: "True",
      hint: "It was agreed at Runnymede to limit the absolute power of the monarch.",
      explanation: "True. King John of England granted the Magna Carta at Runnymede on June 15, 1215, laying the foundations for constitutional law."
    },
    {
      id: "hist_5",
      type: "single",
      question: "Which ancient civilization built the citadel of Machu Picchu in Peru?",
      options: ["Aztecs", "Mayans", "Incas", "Olmecs"],
      answer: "Incas",
      hint: "They ruled the Andean empire before the Spanish conquest.",
      explanation: "Machu Picchu is a 15th-century Inca citadel located in the Eastern Cordillera of southern Peru."
    }
  ]
};
