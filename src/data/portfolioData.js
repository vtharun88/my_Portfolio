export const PROFILE = {
  name: 'Tharun',
  githubUsername: 'vtharun88',
  githubUrl: 'https://github.com/vtharun88',
  portfolioRepoUrl: 'https://github.com/vtharun88/Portfolio_building',
  university: 'REVA University',
  degree: 'Bachelor of Technology (B.Tech)',
  department: 'Computer Science and Engineering (CSE)',
  currentYear: '2nd Year',
  email: null, // Pending verification from user
  linkedinUrl: null, // Pending verification from user
  rollNumber: null, // Pending verification from user
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'leetcode', label: 'LeetCode' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const JOURNEY_MILESTONES = [
  {
    step: '01',
    title: 'Programming Fundamentals through C',
    description:
      'Set up GCC, G++, GDB, and VS Code on Debian GNU/Linux to build a strong foundation in structured programming, pointers, memory allocation, recursion, and data structures.',
    tags: ['C', 'GCC', 'Debian GNU/Linux'],
    status: 'Verified',
  },
  {
    step: '02',
    title: 'Building & Publishing Hello World on GitHub',
    description:
      'Created, compiled, and documented my first C program (hello.c) along with an Activity 1 setup guide and published it to GitHub.',
    tags: ['hello.c', 'README.md', 'GitHub'],
    status: 'Verified',
    link: 'https://github.com/vtharun88/Portfolio',
  },
  {
    step: '03',
    title: 'Pair-Programming Collaboration Activity',
    description:
      'Participated in a collaborative student programming exercise focused on sharing ideas, reviewing code together, coordinating tasks, and documenting the workflow.',
    tags: ['Pair Programming', 'Collaboration'],
    status: 'Details Pending',
    note: 'Collaborator name, repository URL, and commit log will be linked once verified.',
  },
  {
    step: '04',
    title: 'Practising Algorithmic Problem-Solving on LeetCode',
    description:
      'Working through core data structures and algorithmic patterns—breaking down problem statements, analyzing edge cases, and comparing brute-force vs. optimal approaches.',
    tags: ['Algorithms', 'Problem Solving', 'LeetCode'],
    status: 'In Progress',
  },
  {
    step: '05',
    title: 'Structuring a LeetCode Solutions Repository',
    description:
      'Organizing solved problems into topic-wise folders with complexity analysis, individual explanations, and a PROGRESS.md log for consistent tracking.',
    tags: ['leetcode-solutions', 'PROGRESS.md', 'Documentation'],
    status: 'Repository Pending Public Sync',
    link: 'https://github.com/vtharun88/leetcode-solutions',
  },
  {
    step: '06',
    title: 'Exploring Python, Databases & Web Development',
    description:
      'Expanded into Python assignments and data science exploration (Iris & salary datasets), SQL/MySQL concepts, Java fundamentals, and foundational HTML/CSS web layouts.',
    tags: ['Python', 'SQL / MySQL', 'HTML & CSS'],
    status: 'Verified',
  },
  {
    step: '07',
    title: 'Building Practical Web Projects & Deployment Workflows',
    description:
      'Developing this interactive 3D personal portfolio with React, Vite, and Three.js while configuring clean production builds and GitHub Pages deployment.',
    tags: ['React', 'Three.js', 'GitHub Pages'],
    status: 'Active',
    link: 'https://github.com/vtharun88/Portfolio_building',
  },
];

export const FEATURED_PROJECTS = [
  {
    number: '01',
    title: 'My First GitHub Project',
    subtitle: 'Hello World in C',
    category: 'Foundations',
    status: 'Verified on GitHub',
    statusTone: 'verified',
    description:
      'My first practical programming project, created using C. This project helped me understand basic program structure, compilation, execution, documentation, and publishing source code using GitHub.',
    technologies: ['C', 'Python', 'Java', 'HTML', 'GCC', 'VS Code', 'Debian GNU/Linux', 'Git'],
    githubUrl: 'https://github.com/vtharun88/Portfolio',
    githubLabel: 'View Portfolio Repo',
    secondaryUrl: 'https://github.com/vtharun88/Portfolio_building',
    secondaryLabel: 'Portfolio_building',
    details: [
      'Contains README.md (Activity 1 Debian + VS Code + GCC/G++/GDB setup), hello.c, and compiled binary hello',
      'Also includes multi-language environment test files: sample.html, test.java, and test.py',
      'Expected artifact hello-output.png is pending upload to the repository',
    ],
  },
  {
    number: '02',
    title: 'Collaborative Programming Experience',
    subtitle: 'Pair Programming Activity',
    category: 'Teamwork',
    status: 'Placeholder — Details Pending',
    statusTone: 'pending',
    description:
      'A collaborative programming activity focused on working with another student, sharing ideas, understanding code, coordinating tasks, and documenting the development process.',
    technologies: ['Git', 'GitHub', 'Pair Programming'],
    githubUrl: null,
    githubLabel: 'Repository Link Pending',
    details: [
      'Collaboration overview: Joint coding, peer review, and task coordination',
      'Partner details & commit log: Not fabricated—awaiting verified repo URL and partner info',
      'Actual contribution summary: Will be populated once the activity repository is supplied',
    ],
  },
  {
    number: '03',
    title: 'LeetCode Problem-Solving Journey',
    subtitle: 'Structured DSA Practice & Solutions',
    category: 'Algorithms & DSA',
    status: '34 Solved on LeetCode · Repo Sync Pending',
    statusTone: 'verified',
    description:
      'A structured collection of algorithmic and data-structure problems solved through LeetCode in C, with documented approaches, complexity analysis, and ongoing repository organization.',
    technologies: ['C', 'Data Structures', 'Algorithms', 'LeetCode'],
    githubUrl: 'https://github.com/vtharun88/leetcode-solutions',
    githubLabel: 'Solutions Repo (Pending)',
    secondaryUrl: 'https://leetcode.com/u/j8g4sPM9KA/',
    secondaryLabel: 'LeetCode Profile',
    details: [
      'Verified on LeetCode (j8g4sPM9KA): 34 solved in C (21 Easy, 12 Medium, 1 Hard)',
      'Verified Accepted submissions include Two Sum, Add Two Numbers, Longest Substring Without Repeating Characters, Median of Two Sorted Arrays, Longest Palindromic Substring, and Zigzag Conversion',
      'GitHub repo target (vtharun88/leetcode-solutions): 8 required problems across 4 topic folders, README (roll number pending), complexity analysis & PROGRESS.md',
    ],
  },
  {
    number: '04',
    title: 'Personal Developer Portfolio',
    subtitle: 'Interactive 3D Web Experience',
    category: 'Creative Frontend',
    status: 'Active Build',
    statusTone: 'verified',
    description:
      'A personal portfolio project created using AI-assisted development and prompt engineering to present my academic background, technical projects, GitHub contributions, and development journey.',
    technologies: ['React', 'Vite', 'Three.js', 'HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/vtharun88/Portfolio_building',
    githubLabel: 'Portfolio_building',
    secondaryUrl: 'https://github.com/vtharun88/my_Portfolio',
    secondaryLabel: 'my_Portfolio',
    details: [
      'Custom Three.js WebGL interactive digital core, layered particle depth, and 3D perspective card tilt',
      'Built with strict factual integrity—displaying verified GitHub data and honest placeholders',
      'Configured with relative production asset paths for GitHub Pages deployment',
    ],
  },
  {
    number: '05',
    title: 'Smart Gas Leakage Detection and Alert System Using IoT',
    subtitle: 'IoT Safety Monitoring Concept',
    category: 'Academic Concept',
    status: 'Concept Proposal (Not Built)',
    statusTone: 'concept',
    description:
      'An academic mini-project concept focused on detecting gas leakage and providing alerts through an IoT-based monitoring system.',
    technologies: ['IoT Architecture', 'Sensors (Planned)', 'Alert Logic'],
    githubUrl: null,
    githubLabel: 'Concept Documentation Only',
    details: [
      'Designed around early hazardous gas threshold monitoring and timely alert notifications',
      'Currently an academic project concept—physical hardware has not been built or deployed',
    ],
  },
  {
    number: '06',
    title: 'Database-Integrated Web Application',
    subtitle: 'Supabase Auth & Data Persistence',
    category: 'Full-Stack Concept',
    status: 'Concept / Unfinished',
    statusTone: 'concept',
    description:
      'A web application concept involving user signup/login, collection of user information, and saving submitted data into a Supabase database.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    githubUrl: null,
    githubLabel: 'Implementation Pending',
    details: [
      'Planned scope: user authentication flow, structured form collection, and Postgres storage via Supabase',
      'Features are currently in concept/planning stage and not yet implemented or deployed',
    ],
  },
];

export const OTHER_VERIFIED_REPOS = [
  {
    name: 'ACP-MINI-Project',
    description: '2D Graphics Editor in C (* & _ grid) supporting DDA lines, rectangles, triangles, circles, and CRUD object management.',
    language: 'C',
    url: 'https://github.com/vtharun88/ACP-MINI-Project',
  },
  {
    name: 'data-structures',
    description: 'C implementations of stacks, lab exercises, and core data structure programs.',
    language: 'C',
    url: 'https://github.com/vtharun88/data-structures',
  },
  {
    name: 'Placement_training-1',
    description: '4-day intensive C programming repository covering pointers, DMA, recursion, structures, and spiral matrices.',
    language: 'C',
    url: 'https://github.com/vtharun88/Placement_training-1',
  },
  {
    name: 'mini-project',
    description: 'Python for Data Science assignment working with Iris.csv and salary.csv datasets.',
    language: 'Python',
    url: 'https://github.com/vtharun88/mini-project',
  },
  {
    name: 'Web-Development-Activity_2',
    description: 'Multi-section IPL 2026 Ticket Booking static site built with semantic HTML and custom CSS.',
    language: 'HTML / CSS',
    url: 'https://github.com/vtharun88/Web-Development-Activity_2',
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    code: 'LANG',
    items: [
      { name: 'C', tag: 'Practicing' },
      { name: 'Python', tag: 'Practicing' },
      { name: 'Java', tag: 'Learning' },
    ],
  },
  {
    category: 'Web Development',
    code: 'WEB',
    items: [
      { name: 'HTML', tag: 'Worked With' },
      { name: 'CSS', tag: 'Worked With' },
      { name: 'JavaScript', tag: 'Practicing' },
      { name: 'Supabase', tag: 'Exploring' },
    ],
  },
  {
    category: 'Database',
    code: 'DATA',
    items: [
      { name: 'SQL', tag: 'Practicing' },
      { name: 'MySQL', tag: 'Worked With' },
    ],
  },
  {
    category: 'Tools & Environments',
    code: 'ENV',
    items: [
      { name: 'Git', tag: 'Daily Use' },
      { name: 'GitHub', tag: 'Daily Use' },
      { name: 'VS Code', tag: 'Primary IDE' },
      { name: 'Linux', tag: 'Worked With' },
      { name: 'Debian GNU/Linux', tag: 'Daily OS' },
    ],
  },
  {
    category: 'Data Science',
    code: 'PDS',
    items: [
      { name: 'NumPy', tag: 'Exploring' },
      { name: 'Pandas', tag: 'Exploring' },
      { name: 'Matplotlib', tag: 'Exploring' },
      { name: 'Seaborn', tag: 'Exploring' },
    ],
  },
  {
    category: 'Core Computer Science',
    code: 'CS',
    items: [
      { name: 'Data Structures and Algorithms', tag: 'Practicing' },
      { name: 'Problem Solving', tag: 'Practicing' },
      { name: 'Database Management Systems', tag: 'Coursework' },
      { name: 'Object-Oriented Programming', tag: 'Coursework' },
    ],
  },
];

export const ACTIVITY_1_REPO = {
  repoName: 'vtharun88/Portfolio',
  repoUrl: 'https://github.com/vtharun88/Portfolio',
  title: 'Activity 1 – C/C++ Development Environment Setup',
  files: [
    {
      name: 'README.md',
      language: 'Markdown',
      role: 'Environment Setup Log',
      githubFileUrl: 'https://github.com/vtharun88/Portfolio/blob/main/README.md',
      code: `# Activity 1 – C/C++ Development Environment Setup

1. Installed Visual Studio Code on my Debian Linux system.
2. Installed the Microsoft C/C++ extension.
3. Installed GCC, G++, and GDB using the build-essential package.
4. Verified the compiler installation using version commands.
5. Created a C program named hello.c.
6. Compiled the program using GCC.
7. Executed the program successfully and obtained the output "Hello, World!".`,
      outputLabel: 'Checklist Summary',
      output: 'Debian Linux + VS Code + C/C++ Extension + build-essential (GCC, G++, GDB) verified.',
    },
    {
      name: 'hello.c',
      language: 'C',
      role: 'First C Program',
      githubFileUrl: 'https://github.com/vtharun88/Portfolio/blob/main/hello.c',
      code: `#include<stdio.h>
int main(){
    printf("Hello World!  \\n");
    return 0;
}`,
      outputLabel: 'gcc hello.c -o hello && ./hello',
      output: 'Hello World!',
    },
    {
      name: 'test.py',
      language: 'Python',
      role: 'Python Environment Test',
      githubFileUrl: 'https://github.com/vtharun88/Portfolio/blob/main/test.py',
      code: `print("Hello from python !")`,
      outputLabel: 'python3 test.py',
      output: 'Hello from python !',
    },
    {
      name: 'test.java',
      language: 'Java',
      role: 'Java Environment Test',
      githubFileUrl: 'https://github.com/vtharun88/Portfolio/blob/main/test.java',
      code: `public class Test {
    public static void main(String[] args) {
        System.out.println("Hello from Java");
    }
}`,
      outputLabel: 'java Test',
      output: 'Hello from Java',
    },
    {
      name: 'sample.html',
      language: 'HTML',
      role: 'HTML Markup Test',
      githubFileUrl: 'https://github.com/vtharun88/Portfolio/blob/main/sample.html',
      code: `<html>
<body>
<h1>Hello World</h1>
<p>Welcome to VS Code</p>
</body>
</html>`,
      outputLabel: 'Rendered Preview',
      output: 'Heading: "Hello World" — Paragraph: "Welcome to VS Code"',
    },
    {
      name: 'hello',
      language: 'ELF Binary',
      role: 'Compiled C Executable',
      githubFileUrl: 'https://github.com/vtharun88/Portfolio/blob/main/hello',
      code: `// Compiled Linux ELF executable generated from hello.c via:
// $ gcc hello.c -o hello
// Binary executable stored in repository root (binary file omitted from text viewer).`,
      outputLabel: './hello',
      output: 'Hello World!',
    },
  ],
};

export const LEETCODE_PROFILE = {
  username: 'j8g4sPM9KA',
  realName: 'V. Tharun',
  profileUrl: 'https://leetcode.com/u/j8g4sPM9KA/',
  repoUrl: 'https://github.com/vtharun88/leetcode-solutions',
  linkedGithub: 'https://github.com/vtharun88',
  primaryLanguage: 'C',
  stats: {
    total: 34,
    easy: 21,
    medium: 12,
    hard: 1,
  },
  topics: [
    { name: 'Math', count: 17 },
    { name: 'Array', count: 14 },
    { name: 'Hash Table', count: 11 },
    { name: 'String', count: 9 },
    { name: 'Dynamic Programming', count: 5 },
    { name: 'Binary Search', count: 4 },
    { name: 'Recursion', count: 4 },
    { name: 'Sorting', count: 3 },
    { name: 'Matrix', count: 2 },
    { name: 'Greedy', count: 2 },
    { name: 'Divide and Conquer', count: 2 },
    { name: 'Bit Manipulation', count: 2 },
    { name: 'Sliding Window', count: 1 },
    { name: 'Linked List', count: 1 },
    { name: 'Queue', count: 1 },
    { name: 'Two Pointers', count: 1 },
  ],
  acceptedProblems: [
    { title: 'Two Sum', slug: 'two-sum', lang: 'C' },
    { title: 'Add Two Numbers', slug: 'add-two-numbers', lang: 'C' },
    {
      title: 'Longest Substring Without Repeating Characters',
      slug: 'longest-substring-without-repeating-characters',
      lang: 'C',
    },
    {
      title: 'Median of Two Sorted Arrays',
      slug: 'median-of-two-sorted-arrays',
      lang: 'C',
    },
    {
      title: 'Longest Palindromic Substring',
      slug: 'longest-palindromic-substring',
      lang: 'C',
    },
    { title: 'Zigzag Conversion', slug: 'zigzag-conversion', lang: 'C' },
    { title: 'Rotate Image', slug: 'rotate-image', lang: 'C' },
    { title: 'Spiral Matrix', slug: 'spiral-matrix', lang: 'C' },
    {
      title: 'Capacity To Ship Packages Within D Days',
      slug: 'capacity-to-ship-packages-within-d-days',
      lang: 'C',
    },
    { title: 'Valid Anagram', slug: 'valid-anagram', lang: 'C' },
  ],
};

export const CAREER_GOALS = [
  {
    index: '01',
    title: 'Become a Stronger Software Developer',
    detail: 'Write cleaner, modular, well-documented code across systems and web stacks.',
  },
  {
    index: '02',
    title: 'Strengthen Data Structures & Algorithms',
    detail: 'Build steady problem-solving fluency and complexity intuition through regular practice.',
  },
  {
    index: '03',
    title: 'Build Real-World Software Projects',
    detail: 'Move beyond classroom exercises into complete, deployed applications with real databases.',
  },
  {
    index: '04',
    title: 'Explore Modern Technologies',
    detail: 'Deepen hands-on skills across cloud computing, backend services, and interactive web engineering.',
  },
  {
    index: '05',
    title: 'Gain Practical Industry Experience',
    detail: 'Prepare for internships and collaborative engineering teams through open-source habits and projects.',
  },
  {
    index: '06',
    title: 'Explore International Academic Opportunities',
    detail: 'Keep an open horizon toward global computer science programs, research, and technical exchange.',
  },
];
