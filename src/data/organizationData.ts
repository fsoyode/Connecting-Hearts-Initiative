import { Trustee, ProjectItem, BankAccount, StatItem } from '../types';
import videoThumbnailImg from '../assets/images/video_thumbnail_1788041270464.jpg';

export const BRAND_ASSETS = {
  logo: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787954565/logo.jpg',
  heroVideo: 'https://res.cloudinary.com/cxmj9bhs/video/upload/v1787951755/Connecting_Hearts_Women_transformed.mp4',
  welcomeVideo: 'https://res.cloudinary.com/cxmj9bhs/video/upload/v1787952180/ConnectingHearts.mp4',
  videoThumbnail: videoThumbnailImg,
  ebookCover: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1788039654/Ebook_Cover.png',
  aboutBanner: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787952853/H3.png',
  bloomingDamesBanner: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787952760/H2.png',
  projectsBanner: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787952612/H1.png',
  contactBanner: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787952853/H3.png',
};

export const MISSION_STATEMENT =
  'To promote sustainable human development by connecting women to knowledge, experiences, and resources that empower them to improve their quality of life and create positive change in their families and communities.';

export const REGISTRATION_INFO = {
  cacRegistrationDate: 'December 8, 2011',
  registrationNumber: 'RC 48906',
  legalName: 'CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE',
  regulatoryBody: 'Corporate Affairs Commission (CAC), Federal Republic of Nigeria'
};

export const CONTACT_INFO = {
  orgName: 'CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE',
  fullName: 'CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE',
  centreName: 'BLOOMING DAMES CENTRE',
  cacRegistrationDate: 'December 8, 2011',
  registrationNumber: 'RC 48906',
  address: '6, Oshun Close, Old Bodija, Ibadan, Oyo State, Nigeria.',
  phones: ['0802 323 6874', '0703 743 0434', '0805 635 4859'],
  primaryPhone: '0802 323 6874',
  email: 'connectingheartsinitiative@gmail.com',
  inboxEmail: 'connectingheartsinitiative1@gmail.com',
  bloomingDamesEmail: 'bloomingdamescentre@gmail.com',
  website: 'www.connectingheartsinitiative.org',
  papdwi: {
    name: 'Pan African Purpose-Driven Women Initiative',
    website: 'www.papdwi.org',
    email: 'papdwi01@gmail.com',
    phones: ['0703 743 0434', '0805 635 4859']
  }
};

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    name: 'CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE',
    bank: 'Guaranty Trust Bank (GTBank)',
    accountNumber: '0122991391',
    currency: 'NGN'
  },
  {
    name: 'Pan-African Purpose-Driven Women Initiative',
    bank: 'First Bank of Nigeria',
    accountNumber: '2034064993',
    currency: 'NGN'
  }
];

export const STATS: StatItem[] = [
  {
    id: 'conferences-retreats',
    category: 'Projects Executed',
    label: "Conferences, Retreats & Webinars",
    value: 15,
    suffix: '',
    description: "15 Editions of Women's Conference, Retreats and Community Webinar",
    icon: 'Sparkles'
  },
  {
    id: 'brothel-outreaches',
    category: 'Projects Executed',
    label: 'Medical & Brothel Outreaches',
    value: 20,
    suffix: '',
    description: '20 Medical and evangelistic outreach to various brothels',
    icon: 'Award'
  },
  {
    id: 'ladies-of-honour',
    category: 'Impact Reached',
    label: 'Ladies of Honour Reached',
    value: 275,
    suffix: '+',
    description: '275+ Ladies of Honour reached with rehabilitation, trauma care, and faith',
    icon: 'Heart'
  },
  {
    id: 'schools-visited',
    category: 'Education Outreach',
    label: 'Schools Visited',
    value: 12,
    suffix: '',
    description: '12 Secondary schools visited for life skills, mentoring, and climate projects',
    icon: 'GraduationCap'
  }
];

export const TRUSTEES: Trustee[] = [
  {
    id: 'abimbola-okutinyang',
    name: 'Mrs. Okutinyang Abimbola',
    role: 'Founder & Executive Director',
    image: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787949945/Bimbo_Okutinyang.jpg',
    bio: [
      'Abimbola Okutinyang is a visionary leader, entrepreneur, mentor, author, and passionate lover of God with over 30 years of experience spanning business leadership, creative enterprise, entrepreneurship, and social impact. She is the Chief Operating Officer of Bims Living Gardens, a reputable horticultural, event styling, and event experience company recognized for creativity, excellence, and transformational event experiences.',
      'With over three decades of professional and entrepreneurial experience, she has built strong expertise in operations management, creative direction, event experience management, business development, leadership, and community transformation. She is also a Certified Balloon Artist through the Qualatex Balloon Network and has completed executive and entrepreneurial development programs at Lagos Business School and Pan-Atlantic University under the Goldman Sachs Women’s Scholarship for Women Entrepreneurs.',
      'Abimbola is the Founder and Executive Director of CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE and Co-founder of BloomingDames Centre, organizations committed to women’s empowerment, rehabilitation, and sustainable reintegration initiatives for vulnerable women.',
      'A respected speaker and transformational mentor, she is passionate about mindset transformation, faith-driven leadership, entrepreneurship, resilience, and purposeful living. She is the author of Green Living and continues to inspire individuals and communities through her leadership, mentorship, and commitment to meaningful impact.',
      'She is happily married with three children.'
    ]
  },
  {
    id: 'smith-atinuke',
    name: 'Mrs. Smith Atinuke',
    role: 'Trustee & Women Empowerment Advocate',
    image: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787950318/Tinu_Smith.jpg',
    bio: [
      'Dr. Tinu Smith is a multiple award-winning Nigerian-based fashion designer, and the Chief Executive Officer of Datina Designs Fashion House and Fashion School.',
      'She has managed her fashion designing business for over 30 years. She manages Datina Designs Fashion Retail outlet stores in Ibadan and Lagos Nigeria, which showcases her unique clothing line and her two brand labels Datina Designs and Tinu Smith.',
      'Her academic background in Communication and Language Arts / Religious Studies accounts for her enviable affability with her clientele. She is an Alumna of Cornell University U.S.A, where she studied Women\'s Entrepreneurship, sponsored by Bank of America.',
      'She is a Goldman Sachs scholar from the Educational Development Centre, Pan Atlantic University, Lagos Business School, where she studied Entrepreneurial Management. She is an advocate for women and youth empowerment, financial, and digital inclusion for women.',
      'Dr. Tinu was one of the 200 women shortlisted all over Africa for the first Cohort of African Women Entrepreneurship Cooperative business management program sponsored by Global Centre for Entrepreneurship. She was one of the first 100 entrepreneurs shortlisted all over Nigeria for the business management training, sponsored by Development Bank of Nigeria. She studied business management at the CBN Enterprise Development Centre. She bagged her MBA from International School of Management, Lagos, Nigeria.',
      'Dr. Tinu is the lead of She Grows Africa training and innovation hub. She mentors on Women in Africa, Pawen, Cherie Blair Foundation, Tony Elumelu Foundation and Wimbiz. She has empowered over 10,000 women with various vocational skills since the inception of her business. She is an official trainer with ITF and a certified Technical University Trainer. Dr. Tinu is passionate about coaching women-led businesses.',
      'Dr. Tinu is a thought leader and a fellow of the Chartered Institute of Corporate Mentoring and Coaching Nigeria. She is an inspirational speaker for women, business and relationship conferences. She is a Girls and Women Speak Ambassador with IAWPA in collaboration with United Nations. She is a recipient of the 2025 United Nations Fashion Impact Fund.',
      'She is the convener of South West Fashion Summit, Founder of Datcore Business Coaching Academy, which focuses on helping startup businesses navigate their business growth. She is the Founder of She Grows Africa women\'s cooperative, an NGO focused on financial inclusion for women. She is the Co-Founder of She Tech Alliance Africa, where she advocates for digital inclusion for women. She also runs Treasures Refuge Foundation, a social enterprise and a mentoring platform focused on mentoring young women.',
      'She is married to Engr. Olubunmi Smith and they are blessed with two lovely children.'
    ],
    socialLinks: {
      instagram: 'https://www.instagram.com/tinutemi',
      linkedin: 'https://www.linkedin.com/in/atinuke-smith-41354727/',
      facebook: 'https://www.facebook.com/atinukefadahunsismith',
      email: 'smithatinuke@gmail.com',
      phone: '08161163395'
    }
  },
  {
    id: 'oyedele-rose',
    name: 'Mrs. Oyedele Rose',
    role: 'Trustee & Legal Advisor',
    image: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1788034689/Mrs._Rose_Oyedele.jpg',
    bio: [
      'Pastor Rose Oyedele is a respected Kingdom leader, prophetic voice, transformational teacher, accomplished legal practitioner, and international relations expert with more than 35 years of distinguished experience spanning law, governance, leadership development, international cooperation, and ministry.',
      'She currently serves as the Director of International Relations at Afrijapan-AfricAsia International Cooperation, where she fosters strategic partnerships and initiatives that promote collaboration, development, and global engagement across nations. As the Founder and Senior Partner of Accelerium Attorneys, Pastor Rose has provided strategic legal counsel to governments, organizations, faith-based institutions, and international bodies.',
      'Her contributions to public service include serving as Senior Special Assistant on Legal Matters and later Special Adviser on Due Process and Public Procurement to the Oyo State Government, where her leadership and governance reforms helped save the state billions of naira while advancing transparency, accountability, and institutional excellence.',
      'Beyond her remarkable professional accomplishments, Pastor Rose is widely known for her prophetic insight, inspirational teaching, and unwavering commitment to helping people discover their God-given identity, purpose, and potential. Through mentorship, intercession, leadership development, and Kingdom-focused ministry, she has inspired countless individuals to rise above limitations and become agents of transformation in their communities, professions, and spheres of influence.',
      'A passionate advocate for the empowerment of women and the advancement of ethical leadership, Pastor Rose carries a message of hope, purpose, and destiny. Her life and ministry continue to bridge the worlds of faith, leadership, governance, and global impact, demonstrating that true influence begins when people align with God’s purpose for their lives.',
      'Pastor Rose is joyfully married to Pastor Ranti Oyedele, Senior Pastor and Undershepherd of Christ the Day Spring Church. Together, they are blessed with three wonderful children.'
    ]
  },
  {
    id: 'wale-adeyemo-abidemi',
    name: 'Mrs. Wale-Adeyemo Abidemi',
    role: 'Trustee & Enterprise Leader',
    image: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787950129/Abidemi_Wale_Adeyemo.jpg',
    bio: [
      '\'Bidemi Wale-Adeyemo has over fifteen years experience in the food and catering industry with cutting edge culinary and entrepreneurial skills.',
      'In order to model and maintain International standards in food and catering services, she attends major International food and hospitality fairs, like the Gulf Food Fair, Dubai, United Arab Emirates; Hotelympia, London, United Kingdom; Carlton Fair, China.',
      '\'Bidemi holds a Masters Degree in Environmental Biology from the University of Ibadan and a Certificate in Entrepreneurial Management from the Entrepreneurship Development Centre (EDC), Pan Atlantic University, Lagos.',
      '\'Bidemi Wale Adeyemo is the Chief Executive Officer of City-Chefs Limited, a duly incorporated Nigerian company with interests in food, hospitality and agriculture.',
      'In 2017, she led her team at City-Chefs Limited to establish naijasoups.com, an online soup portal which delivers nutritious, tasty and healthy soups to the doorsteps of Ibadan City residents.'
    ]
  },
  {
    id: 'eboda-adeola',
    name: 'Mrs. Eboda Adeola',
    role: 'Trustee',
    image: 'https://res.cloudinary.com/cxmj9bhs/image/upload/v1787951560/Adeola_Eboda.jpg',
    bio: [
      'Profile information coming soon.'
    ],
    placeholder: true
  }
];

export const ADVISORY_BOARD = [
  { name: 'Pastor Majorie Esomowei', role: 'Advisory Board Member' },
  { name: 'Mrs. Mobolaji Adeniyi', role: 'Advisory Board Member' },
  { name: 'Mrs. Bunmi Apampa', role: 'Advisory Board Member' },
  { name: 'Dr. Yemi Falayajo', role: 'Advisory Board Member' },
  { name: 'Mrs. Ajuma Madojemu', role: 'Advisory Board Member' }
];

export const CORE_VALUES = [
  { letter: 'G', word: 'Godliness', desc: 'Anchoring every initiative in unwavering reverence for God and moral integrity.' },
  { letter: 'R', word: 'Reverence', desc: 'Honoring human life, divine purpose, and the sanctity of every woman’s journey.' },
  { letter: 'A', word: 'Accountability', desc: 'Maintaining total transparency and stewardship in our resources and actions.' },
  { letter: 'C', word: 'Collaboration & Confidentiality', desc: 'Working together in trusted unity while safeguarding the privacy and safety of all women.' },
  { letter: 'E', word: 'Equity', desc: 'Ensuring fair access to opportunities, resources, and justice for every vulnerable individual.' },
  { letter: 'S', word: 'Safety', desc: 'Providing safe, trauma-informed physical and emotional spaces for healing.' },
  { letter: 'E', word: 'Empowerment', desc: 'Equipping women with sustainable vocational, financial, and leadership capacities.' },
  { letter: 'E', word: 'Empathy', desc: 'Walking alongside women with genuine compassion, understanding, and love.' },
  { letter: 'D', word: 'Dignity', desc: 'Restoring honor, self-worth, and identity to every life we touch.' }
];

export const TRANSFORMATION_STORY = {
  name: 'Bola Obi',
  title: 'From Brothel to Certified Caterer & Joyful Mother',
  story: [
    'I am Bola Obi. I was introduced into prostitution by my Aunt 10 years ago, who brought me to Ibadan for greener pastures. I had no choice, I had to stay in it.',
    'I was invited for their women’s conference with other girls at the brothel. It was a beautiful experience and I rededicated my life to Christ.',
    'The ladies promised to help me get my life back. I thought it was a fad because so many people come to the brothel to help us but never keep their word. To my amazement, they did.',
    'I was trained as a caterer for a year, all expenses paid by the organization. Now I am gainfully employed with one of the best restaurants in Ibadan. I earn a living for myself now. I am married with a bouncing baby boy; I can’t believe I have a life of my own.',
    'The Blooming Dames Centre is still mentoring me to ensure I am comfortable. I hope to help reach out to other girls in the future.'
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'climate-change-adaptation',
    title: 'Climate Change Adaptation Project',
    subtitle: '12 Secondary Schools in Ibadan South East Local Government, Oyo State',
    tag: 'Environmental & Economic Development',
    description: 'The goal of the project is to promote the planting of economic trees to address environmental problems and provide sustainable ecological and nutritional benefits in 12 secondary schools across Oyo State.',
    funders: 'GEF / SGP / UNDP / CHI',
    stats: [
      { label: 'Secondary Schools Reached', value: '12' },
      { label: 'Climate Change Clubs Established', value: '12' },
      { label: 'Participating School Communities', value: '12' }
    ],
    highlights: [
      '12 secondary schools across Ibadan South East Local Government actively engaged.',
      'Establishment of 12 student Climate Change Clubs to champion environmental stewardship.',
      'Economic tree planting and environmental sustainability education integrated into school communities.',
      'Collaboration with international and national development partners (GEF / SGP / UNDP / CHI).'
    ]
  },
  {
    id: 'blooming-dames-centre',
    title: 'Blooming Dames Centre — Project 100/10',
    subtitle: 'Nurturing Lives — Ladies of Honour and Virtue',
    tag: 'Rehabilitation & Livelihoods',
    description: 'Dedicated to nurturing 100 vulnerable women escaping trafficking, sexual and gender-based violence (SGBV), and commercial sex work through holistic rehabilitation, trauma-informed counseling, vocational mastery, and economic reintegration.',
    highlights: [
      'Comprehensive spiritual discipleship and faith-based emotional counseling.',
      'Safe residential accommodation, daily feeding, and medical care.',
      '1-year intensive vocational training in catering, fashion, beauty, and craftsmanship.',
      'Financial literacy, micro-enterprise setup grants, and ongoing business mentorship.'
    ]
  },
  {
    id: 'annual-womens-conference',
    title: 'Annual Connecting Hearts Women\'s Conference',
    subtitle: 'Equipping Women to Discover & Fulfill Their God-Given Purpose',
    tag: 'Faith & Mindset Transformation',
    description: 'Over the years, we have hosted these life-transforming conferences to equip women across all societal backgrounds to fulfill their God-given potential. It is a sacred time of true refreshing, healing, and empowerment in the presence of our Creator.',
    highlights: [
      'Annual gathering reaching hundreds of women from urban centres and vulnerable communities.',
      'Dynamic sessions on leadership, spiritual growth, marriage, and mental wellness.',
      'Direct outreach into brothels and marginalized districts inviting women to transform their lives.'
    ]
  },
  {
    id: 'connect-hub',
    title: 'Connect-Hub (C-Hub)',
    subtitle: 'Youth Life Skills & Future Readiness Outreach',
    tag: 'Youth Development',
    description: 'An intentional outreach to secondary school students equipping adolescent boys and girls with critical life skills, moral fortitude, career guidance, and self-worth so they make informed choices for a productive and purposeful life.',
    highlights: [
      'Interactive school workshops on peer pressure resistance, dignity, and goal setting.',
      'Mentorship circles connecting young girls with inspiring female professionals.',
      'Early prevention against trafficking, exploitation, and substance abuse.'
    ]
  }
];

export const URGENT_NEEDS = [
  { name: 'Food Stuffs & Nutrition', icon: 'Utensils', desc: 'Wholesome feeding for women in residence' },
  { name: '9 Electric Fans', icon: 'Fan', desc: 'Cooling for training workshops & dormitories' },
  { name: 'Solar Energy Panels', icon: 'Sun', desc: 'Reliable clean power for lighting & machines' },
  { name: 'Projector & Screen', icon: 'Tv', desc: 'Multimedia training & conference presentations' },
  { name: 'Laptops for Digital Skills', icon: 'Laptop', desc: 'Digital literacy & business management' },
  { name: 'Air Conditioners', icon: 'Wind', desc: 'Climate control for ICT & catering rooms' },
  { name: 'Office Furniture & Fittings', icon: 'Armchair', desc: 'Desks, chairs, and training workstations' },
  { name: 'Clothing & Personal Care', icon: 'Shirt', desc: 'Dignity kits and apparel for incoming ladies' },
  { name: 'Operational Bus / Vehicle', icon: 'Bus', desc: 'Safe transport for outreach & school visits' },
  { name: 'Household Utensils', icon: 'CookingPot', desc: 'Catering lab equipment & daily dining' },
  { name: '5 KVA Generator', icon: 'Zap', desc: 'Backup electricity for vocational machines' },
  { name: 'Industrial Fans', icon: 'Sparkles', desc: 'Ventilation for sewing & production hubs' }
];
