export interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  date: string;
  likes: number;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  content: string[];
  category: 'Technology' | 'Sports' | 'Politics' | 'Business' | 'Entertainment' | 'Health' | 'Science' | 'Education' | 'India' | 'World';
  tags: string[];
  image: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  likes: number;
  bookmarks: number;
  views: number;
  comments: Comment[];
  trendingRank?: number; // 1 to 10
  videoUrl?: string; // If it's a video news
  videoDuration?: string;
}

export const newsData: NewsItem[] = [
  {
    id: "tech-quantum-2026",
    title: "Quantum Computing Breakthrough: Researchers Achieve Coherence at Room Temperature",
    description: "In a landmark achievement, physicists have maintained qubit stability for over 10 minutes without ultra-low refrigeration, opening the door to commercial quantum PCs.",
    content: [
      "For decades, the holy grail of quantum computing has been operating qubits—the fundamental building blocks of quantum information—at room temperature. Until now, quantum processors required massive, expensive dilution refrigerators to cool systems down to near absolute zero (-273°C) to prevent environmental noise from destroying delicate quantum states (decoherence).",
      "A joint research initiative between scientists in Bengaluru, Munich, and Boston has successfully overcome this thermal barrier. By leveraging a novel synthetic diamond crystal lattice doped with precisely aligned nitrogen-vacancy (NV) centers, the team kept quantum coherence active for an unprecedented 10.4 minutes at standard room temperature (21°C).",
      "This breakthrough effectively bypasses the requirement for complex cryogenics. Industry leaders predict this will accelerate the timeline for commercial quantum advantage by at least a decade, with immense implications for cryptographic security, molecular modeling for drug discovery, and next-generation AI model training.",
      "The next step for the research consortium is scaling this diamond-lattice architecture to support multi-qubit gates. If successful, we could see desktop-sized quantum co-processors integrated into specialized datacenters by 2029."
    ],
    category: "Technology",
    tags: ["Quantum Computing", "Physics", "DeepTech", "Innovation"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    author: "Dr. Aris Thorne",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    date: "June 29, 2026",
    readTime: "4 min read",
    likes: 342,
    bookmarks: 89,
    views: 1250,
    trendingRank: 1,
    comments: [
      { id: "c1", user: "Rohan Verma", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", text: "This is absolutely massive! If cryogenics are no longer a bottleneck, quantum PCs are closer than we think.", date: "10 hours ago", likes: 24 },
      { id: "c2", user: "Sarah Jenkins", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80", text: "Fascinating work. I wonder how they intend to solve the error-correction challenges at this temperature.", date: "8 hours ago", likes: 12 }
    ]
  },
  {
    id: "world-climate-summit",
    title: "Global Climate Accord 2026: Nations Agree on Legally Binding Carbon Tariffs",
    description: "In a historic resolution, 142 nations have signed the Geneva Pact, introducing strict carbon-border adjustment taxes to penalize high-emission manufacturing globally.",
    content: [
      "The latest United Nations Climate Summit has concluded with an unexpected and historic breakthrough. Under the newly christened Geneva Pact, 142 countries, representing over 85% of global GDP, have agreed to implement legally binding, reciprocal carbon tariffs starting January 1, 2027.",
      "Unlike previous climate treaties that relied on voluntary reduction targets, the new accord uses hard economic enforcement. Goods imported from nations that fail to meet strict decarbonization quotas will face severe carbon-border adjustment mechanisms (CBAM), leveling the playing field for countries investing in green infrastructure.",
      "The negotiations, which ran four days over schedule, saw intense debates between industrial leaders and emerging economies. A key compromise was the creation of a $450 billion 'Green Leap' fund, subsidized by carbon tax revenues, to finance solar, wind, and nuclear energy transitions in developing nations.",
      "Climate activists have praised the agreement as the first treaty with 'actual teeth.' Stock markets responded instantly, with renewable energy equities surging up to 15% in early trading, while traditional heavy industrial sectors experienced mild contractions."
    ],
    category: "World",
    tags: ["Climate Change", "Global Politics", "Sustainability", "Economy"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    author: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    date: "June 28, 2026",
    readTime: "6 min read",
    likes: 512,
    bookmarks: 145,
    views: 2400,
    trendingRank: 2,
    comments: [
      { id: "c3", user: "Dieter Black", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80", text: "Finally! Voluntary agreements did nothing. Economic penalties are the only language corporate polluters understand.", date: "1 day ago", likes: 88 }
    ]
  },
  {
    id: "india-chandrayaan-4",
    title: "India's ISRO Successfully Launches Chandrayaan-4 Lunar Sample Return Mission",
    description: "The LVM3-M5 rocket lifted off flawlessly from Sriharikota, carrying a heavy-lift lander and robotic ascent stage designed to bring back 2kg of south pole lunar soil.",
    content: [
      "The Indian Space Research Organisation (ISRO) has written another golden chapter in space exploration. In the early hours of Tuesday, ISRO’s heaviest launcher, the LVM3-M5, lifted off from the Satish Dhawan Space Centre in Sriharikota, placing the Chandrayaan-4 spacecraft into a precise super-synchronous transfer orbit.",
      "Chandrayaan-4 is India's first-ever lunar sample return mission. It targets the unexplored, permanently shadowed regions near the lunar South Pole—an area rich in water ice and volatile compounds that could sustain future human habitats.",
      "The mission profile is highly complex, involving a double-launch architecture. The first module comprises a precision soft-lander and an automated drill. Once the robotic arm collects up to 2 kilograms of subsurface regolith, a specialized ascent vehicle will launch from the lunar surface to rendezvous with an orbiting return capsule.",
      "ISRO Chairman S. Somanath confirmed that all solar arrays deployed flawlessly and the first orbital correction maneuver was completed with textbook accuracy. The lander is expected to begin its descent phase in approximately 22 days."
    ],
    category: "India",
    tags: ["ISRO", "Space Exploration", "Chandrayaan", "Moon Mission"],
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    author: "Rajesh Iyer",
    authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    date: "June 29, 2026",
    readTime: "5 min read",
    likes: 984,
    bookmarks: 310,
    views: 4500,
    trendingRank: 3,
    comments: [
      { id: "c4", user: "Amit Sharma", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80", text: "Jai Hind! Proud moment for all Indians. ISRO continues to achieve astronomical heights on frugal budgets.", date: "5 hours ago", likes: 112 }
    ]
  },
  {
    id: "sports-worldcup-victory",
    title: "The Great Underdog Triumph: Japan Wins Men's Football Championship in Dramatic Overtime",
    description: "Against all oddsmakers, Japan claimed its first international gold with a stunning 3-2 overtime victory over powerhouse France in a breathtaking final match.",
    content: [
      "No pundit, sports bookmaker, or casual fan could have scripted the final 120 minutes of the tournament. In what is already being labeled the greatest international football final of the 21st century, Japan defeated reigning titans France 3-2 after extra time.",
      "Playing in front of a roaring crowd of 88,000 in Munich, Japan’s disciplined high-press defense clashed directly with France's explosive counter-attacking wingers. France led 2-0 early in the second half, courtesy of two stellar goals by their veteran superstar forward.",
      "But a tactical adjustment by Japan’s manager sparked a legendary comeback. Substituting two fresh-legged wingers, Japan capitalized on transition gaps, scoring in the 74th and 86th minutes to force extra time.",
      "The golden moment came in the 114th minute. A brilliant overhead bicycle kick from 19-year-old substitute Kenji Sato sailed past the keeper’s fingertips, cementing Japan's historic rise as a world football superpower. The streets of Tokyo, Osaka, and Yokohama erupted in unprecedented overnight celebrations."
    ],
    category: "Sports",
    tags: ["Football", "Championship", "Underdog Story", "Match Report"],
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
    author: "Marco Rossi",
    authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
    date: "June 27, 2026",
    readTime: "4 min read",
    likes: 642,
    bookmarks: 72,
    views: 1980,
    trendingRank: 4,
    comments: [
      { id: "c5", user: "Takahiro Kurata", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80", text: "I have tears in my eyes. Nobody believed in us! What a warrior spirit shown by our team.", date: "2 days ago", likes: 154 }
    ]
  },
  {
    id: "politics-ai-regulation",
    title: "UN Approves Landmark 'AI Sovereign Safety Framework' Signed by 120 Countries",
    description: "The global treaty introduces strict audits on neural networks exceeding 10^26 FLOPs and bans autonomous kinetic weapon systems completely.",
    content: [
      "Following eighteen months of fierce diplomatic negotiations, the United Nations General Assembly has overwhelmingly passed the 'AI Sovereign Safety Framework.' It represents the first legally binding, international charter aimed at governing frontier artificial intelligence systems.",
      "The treaty establishes three critical pillars: First, any artificial intelligence model requiring computational training exceeding 10^26 Floating Point Operations (FLOPs) must undergo independent safety audits before public release. Second, all synthetic media (images, audio, and video) must carry cryptographically verified watermarks. Third, it institutes a global, unconditional ban on autonomous kinetic weapons systems.",
      "Signatories include major technology hubs, with the United States, India, the European Union, and Japan signing immediately. The treaty will be monitored by a newly established agency, the International Artificial Intelligence Agency (IAIA), modeled after the IAEA nuclear watchdog.",
      "Civil liberties groups have praised the watermark mandate but cautioned that auditing models is a moving target. Technology stock indices initially dipped 2% as analysts digested the compliance costs, but stabilized as major tech CEOs released statements of support."
    ],
    category: "Politics",
    tags: ["AI Ethics", "United Nations", "Global Policy", "Silicon Valley"],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80",
    author: "Sarah Sterling",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    date: "June 26, 2026",
    readTime: "5 min read",
    likes: 420,
    bookmarks: 118,
    views: 1850,
    trendingRank: 5,
    comments: []
  },
  {
    id: "business-fed-inflation",
    title: "Federal Reserve Holds Rates Steady as Global Inflation Cools to Target 2.0%",
    description: "The Fed signaled a 'soft landing' has been achieved, hinting at a potential series of gentle interest rate cuts in the upcoming financial quarters.",
    content: [
      "In a widely anticipated move, the Federal Reserve kept its benchmark interest rate unchanged at its June meeting. However, the accompanying policy statement delivered an incredibly bullish signal to global markets, declaring that inflation has sustainably cooled to its long-term target of 2.0%.",
      "Fed Chairman Jerome Powell, addressing a packed press conference, noted that the job market has remained resiliently robust and GDP growth has remained stable. This combination—conquering high post-pandemic inflation without triggering a recession—represents the elusive 'soft landing' that central bankers strive for.",
      "Powell hinted that the committee will shift focus from inflation containment to economic expansion. Financial analysts interpret the revised dot-plot chart as a clear signal for three 25-basis-point rate cuts starting in September, which would significantly ease borrowing costs for mortgages, auto loans, and corporate debt.",
      "Wall Street rallied strongly on the news. The S&P 500 reached a historic closing high, and bond yields retreated to their lowest levels in two years, injecting optimistic liquidity throughout international trading floors."
    ],
    category: "Business",
    tags: ["Inflation", "Federal Reserve", "Wall Street", "Interest Rates"],
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80",
    author: "David Vance",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    date: "June 25, 2026",
    readTime: "4 min read",
    likes: 315,
    bookmarks: 94,
    views: 1420,
    trendingRank: 6,
    comments: []
  },
  {
    id: "health-cancer-vaccine",
    title: "Clinical Trials for Universal Cancer Vaccine Show Unprecedented 88% Remission Rates",
    description: "Phase II results of the therapeutic mRNA-9923 vaccine targeting solid tumors show stunning success in training the body to attack persistent malignant cells.",
    content: [
      "The fight against cancer has taken a monumental leap forward. Medical giant BioNTech, in partnership with the National Institutes of Health, released preliminary Phase II clinical data for its personalized, therapeutic cancer vaccine, mRNA-9923.",
      "The trial, which involved 420 patients with advanced stage III and IV melanoma, lung, and pancreatic cancers, reported an astounding 88% complete or partial remission rate over a 24-month observation period. The vaccine operates by sequencing a patient's individual tumor biopsy, then drafting custom mRNA strands that instruct the immune system’s T-cells to identify and destroy cells expressing those exact neoantigen mutations.",
      "Unlike traditional chemotherapy, which acts as a broad cytotoxin and destroys healthy tissue, mRNA-9923 is hyper-targeted. Side effects were reported as extremely mild, mostly restricted to temporary fatigue and light fever, resembling a standard seasonal flu shot.",
      "The FDA has granted the therapy 'Breakthrough Designation,' initiating an accelerated Phase III multi-continent trial. If these success rates hold, clinical approval could occur by early 2028, turning cancer from a terminal diagnosis into a highly manageable, curable condition."
    ],
    category: "Health",
    tags: ["Cancer Cure", "mRNA Technology", "Medical Biotech", "Clinical Trials"],
    image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=800&q=80",
    author: "Dr. Amanda Cole",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    date: "June 24, 2026",
    readTime: "6 min read",
    likes: 874,
    bookmarks: 254,
    views: 3800,
    trendingRank: 7,
    comments: [
      { id: "c6", user: "Michael Chen", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80", text: "This is a miracle of science. My mother lost her battle to pancreatic cancer, and knowing others might be spared from that pain is beautiful.", date: "5 days ago", likes: 215 }
    ]
  },
  {
    id: "science-mariana-trench",
    title: "Deep Sea Expeditions Discover 150 Previously Unknown Species in Mariana Trench",
    description: "Using the autonomous deep-ocean rover 'Abyssos', marine biologists cataloged bioluminescent creatures thriving at hydrostatic pressures of 11,000 meters.",
    content: [
      "The deepest, darkest crevice of our planet has revealed a treasure trove of biological wonders. The Joint Oceanic Exploration (JOE) consortium has returned from a 60-day research cruise near Guam, bringing back spectacular footage and physical specimens of 150 newly discovered deep-sea species.",
      "Using the heavy-duty titanium-alloy rover 'Abyssos,' designed to withstand pressures exceeding 1,000 atmospheres, scientists explored deep hydrothermal vents and sediment beds at the bottom of the Challenger Deep (approx. 10,994 meters).",
      "Among the most extraordinary discoveries is the 'Starlight Glass-Squid'—a completely translucent organism that utilizes internal symbiotic bacteria to project complex geometric bioluminescent patterns, likely used for decoy-hunting and mate communication. Researchers also cataloged extremophile bacteria that digest methane directly, functioning without any dependency on solar-powered food chains.",
      "Dr. Lisa DuPont, lead biologist, noted that studying these organisms' cellular structures could yield crucial insights into protein stability under extreme pressures, opening new frontiers in industrial biochemistry and genetics."
    ],
    category: "Science",
    tags: ["Ocean Exploration", "Marine Biology", "Deep Sea", "Mariana Trench"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    author: "Dr. Lisa DuPont",
    authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    date: "June 23, 2026",
    readTime: "5 min read",
    likes: 540,
    bookmarks: 162,
    views: 2100,
    trendingRank: 8,
    comments: []
  },
  {
    id: "edu-vr-classrooms",
    title: "Virtual Reality & AI Classrooms Revolutionize Rural and Remote Education",
    description: "A joint pilot program in 1,200 schools across hilly and remote areas shows massive surges in student engagement, utilizing immersive history and physics models.",
    content: [
      "In remote mountain schools and rural farming districts, children are walking among dinosaurs, exploring the rings of Saturn, and dissecting virtual frogs. This is the reality of the 'Apex Immersive Learning Initiative,' a massive non-profit campaign deploying low-cost standalone VR headsets to underserved schools.",
      "The program integrates real-time AI tutors within the VR space. For example, during a module on ancient Rome, students can directly converse with an AI-driven Julius Caesar, asking questions about Roman architecture, military tactics, or societal hierarchies, translated instantly into regional dialects.",
      "The quantitative results are striking. An independent study of 1,200 participating schools recorded a 42% increase in math retention, a 60% reduction in high school absenteeism, and high levels of subject enthusiasm.",
      "Funding from major technology corporations has guaranteed the next phase: distributing an additional 50,000 solar-charged headsets to remote tribal regions, proving that high technology can bridge economic divides rather than widen them."
    ],
    category: "Education",
    tags: ["EdTech", "Virtual Reality", "AI Tutors", "Rural Schools"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    author: "Malala Sen",
    authorAvatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=150&q=80",
    date: "June 22, 2026",
    readTime: "4 min read",
    likes: 480,
    bookmarks: 132,
    views: 1600,
    trendingRank: 9,
    comments: []
  },
  {
    id: "ent-revival-of-celluloid",
    title: "Celluloid Resurgence: Why Indie Directors and Cinephiles Are Abandoning Digital",
    description: "In an era of pristine 8K digital sensors, film camera rentals and celluloid film processing labs are seeing a massive, highly lucrative surge in consumer demand.",
    content: [
      "In an industry dominated by crisp, mathematically perfect 8K digital sensors, an unexpected rebellion is underway. Across Hollywood and international indie circuits, directors are turning their backs on digital files, opting instead to shoot on 35mm, 16mm, and even Super 8 celluloid film.",
      "processing laboratories that were on the brink of bankruptcy a decade ago are now operating at absolute maximum capacity, reporting a 300% surge in order volume. Filmmakers argue that celluloid offers an irreplaceable organic aesthetic: the texture of silver-halide grain, deep chemical color gradients, and a natural highlight roll-off that digital algorithms struggle to replicate accurately.",
      "The trend has spilled over to young consumers, with analog film photography enjoying an explosive renaissance. Disposable cameras, vintage SLR bodies, and film rolls have become status symbols for Gen-Z creators seeking authentic, tactile imperfection in a hyper-digitized landscape.",
      "Major studios are noticing the trend. Kodak recently announced the expansion of its film manufacturing facilities, hiring 500 new chemical engineers to keep up with global celluloid demands."
    ],
    category: "Entertainment",
    tags: ["Celluloid", "Cinema Trends", "Analogue Film", "Hollywood"],
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    author: "Christopher Ross",
    authorAvatar: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&w=150&q=80",
    date: "June 21, 2026",
    readTime: "5 min read",
    likes: 412,
    bookmarks: 82,
    views: 1300,
    trendingRank: 10,
    comments: []
  },
  {
    id: "tech-generative-3d",
    title: "Generative 3D Engines Redefine Video Game Development Pipelines",
    description: "Next-gen game developers are adopting real-time generative models to sculpt high-fidelity 3D assets, slashing development times and budgets by 70%.",
    content: [
      "The gaming industry is undergoing a structural paradigm shift. Newly launched generative 3D neural engines are enabling developers to synthesize high-topology models, textures, and environmental assets using simple prompt-engineering frameworks.",
      "Previously, creating an immersive, photorealistic forest or cybernetic city required months of meticulous labor by specialized digital artists. Today, these models generate clean, fully-rigged 3D wireframes with physically-based rendering (PBR) textures in less than 30 seconds.",
      "While some trade unions raise concerns over intellectual property and employment displacement, forward-thinking studios are leveraging the technology to empower smaller indie teams. Creators can now pitch and build expansive, AAA-quality open worlds that were once the exclusive domain of billion-dollar publishers.",
      "As real-time rendering engines like Unreal Engine 6 integrate these AI pipelines directly, the barrier to entry for virtual storytelling is collapsing completely."
    ],
    category: "Technology",
    tags: ["GameDev", "Generative AI", "Unreal Engine", "3D Art"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    author: "Dr. Aris Thorne",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    date: "June 20, 2026",
    readTime: "3 min read",
    likes: 280,
    bookmarks: 67,
    views: 1100,
    comments: []
  },
  {
    id: "india-semiconductor-plant",
    title: "India's First Mega Semiconductor Fabrication Plant Begins Production in Gujarat",
    description: "The state-of-the-art 28nm fab facility is poised to supply millions of domestic microchips for smartphones, electric vehicles, and defense avionics.",
    content: [
      "In a monumental milestone for national self-reliance, India’s first commercial semiconductor fabrication facility has officially commenced commercial wafer production in Gujarat’s Dholera Special Investment Region.",
      "The massive $11 billion mega-fab, built in partnership with leading global foundries, operates a 28-nanometer fabrication line. This node is a critical workhorse for automotive microcontrollers, consumer electronics, and smart IoT devices.",
      "The plant is projected to generate over 20,000 highly skilled jobs and build a comprehensive domestic supply ecosystem, lessening reliance on imported silicon chips. With nearby testing and packaging facilities opening later this year, Dholera is quickly earning its title as India’s Silicon Valley of manufacturing.",
      "Government officials confirmed that global EV and telecommunication giants have already placed heavy advance orders for the first batch of silicon wafers, highlighting immediate domestic demand."
    ],
    category: "India",
    tags: ["Semiconductors", "Make in India", "Dholera", "Electronics"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    author: "Rajesh Iyer",
    authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    date: "June 19, 2026",
    readTime: "4 min read",
    likes: 712,
    bookmarks: 189,
    views: 3100,
    comments: []
  }
];

export interface VideoNews {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  category: string;
  views: string;
  videoUrl: string;
}

export const videoNewsData: VideoNews[] = [
  {
    id: "v1",
    title: "Behind the Scenes: Inside ISRO's Clean Rooms Preparing Chandrayaan-4",
    duration: "04:12",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    category: "Space",
    views: "245K views",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "v2",
    title: "Quantum Computing Explained: What the Coherence Breakthrough Means for You",
    duration: "06:30",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80",
    category: "Technology",
    views: "189K views",
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: "v3",
    title: "Emotional Moments: Fans Celebrate Japan's Football Triumph Around the World",
    duration: "03:15",
    thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80",
    category: "Sports",
    views: "520K views",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "v4",
    title: "Deep Sea Footage: Starlight Glass-Squid Captured Swimming in the Mariana Trench",
    duration: "02:45",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    category: "Science",
    views: "340K views",
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  }
];
