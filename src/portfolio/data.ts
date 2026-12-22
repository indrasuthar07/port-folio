import aether from '../assets/aether.png';
import cmdora from '../assets/cmdora.png';
import paywallet from '../assets/paywallet.png';
import talksy from '../assets/talksy.png';
import mednama from '../assets/mednama.png';
import quiz from '../assets/quiz.png';
import nextask from '../assets/nextask.png';
import lockr from '../assets/lockr.png';

export const profile = {
  name: 'Indra Suthar',
  email: 'indrasuthar14@gmail.com',
  github: 'https://github.com/indrasuthar07',
  linkedin: 'https://linkedin.com/in/indar-suthar',
  twitter: 'https://x.com/indrasuthar07',
  avatar: 'https://avatars.githubusercontent.com/u/182353910?v=4',
  resume: '/indra_resume.pdf',
};

export interface Project {
  name: string;
  description: string;
  image: string;
  live: string;
  code: string;
  tech: string[];
}

export const projects: Project[] = [
  { name: 'Aether', description: 'Share a live terminal with a six-digit code. A browser viewer and a local CLI connect over WebRTC, with no SSH setup.', image: aether, live: 'https://useaether.vercel.app/', code: 'https://github.com/indrasuthar07/Aether', tech: ['TypeScript', 'React', 'Node.js', 'WebRTC'] },
  { name: 'Cmdora', description: 'A CLI that turns plain English into shell and Git commands. Built with local workflows, structured AI responses, and checks before execution.', image: cmdora, live: 'https://cmdora-ai.vercel.app/', code: 'https://github.com/indrasuthar07/cmdora', tech: ['Python', 'Gemini', 'Git', 'Pytest'] },
  { name: 'PayWallet', description: 'A full-stack payment app with QR codes, account transfers, and a dashboard for tracking transactions.', image: paywallet, live: 'https://paywalletlive.vercel.app/', code: 'https://github.com/indrasuthar07/PAYMENT-SYSTEM', tech: ['React', 'Node.js', 'MongoDB'] },
  { name: 'Talksy', description: 'Group video calls, screen sharing, and messaging in one place, with authenticated accounts and a responsive interface.', image: talksy, live: 'https://talksy-chat-app-r5tg.onrender.com/', code: 'https://github.com/indrasuthar07/talksy-chat-app', tech: ['React', 'Express', 'MongoDB', 'Stream API'] },
  { name: 'MedNama', description: 'Built for Smart India Hackathon: a FHIR-compatible bridge between NAMASTE and WHO ICD-11 medical codes.', image: mednama, live: '', code: 'https://github.com/indrasuthar07/MedNama-SIH25', tech: ['Node.js', 'REST APIs', 'OAuth'] },
  { name: 'LLMQuiz Engine', description: 'Turn a PDF into multiple-choice questions, then check answers with contextual feedback using OpenAI and LangChain.', image: quiz, live: '', code: 'https://github.com/indrasuthar07/MCQ_GEN-GenAI-', tech: ['Python', 'OpenAI', 'LangChain', 'Streamlit'] },
  { name: 'NexTask', description: 'A project tracker with Kanban, list, and timeline views. Move tasks between views with custom drag-and-drop interactions.', image: nextask, live: 'https://multiview-project-tracker-alpha.vercel.app/', code: 'https://github.com/indrasuthar07/NexTask', tech: ['React', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Lockr', description: 'A password-manager project with account authentication, saved credentials, and one-click copy.', image: lockr, live: 'https://pass-manager-lite.vercel.app/', code: 'https://github.com/indrasuthar07/PASS-MANAGER', tech: ['React', 'Node.js', 'MongoDB'] },
];

export const skillGroups = [
  { name: 'Frontend', skills: ['React', 'Tailwind CSS', 'shadcn/ui'] },
  { name: 'Backend', skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'WebSockets', 'PostgreSQL'] },
  { name: 'Generative AI', skills: ['OpenAI', 'LangChain', 'RAG', 'VectorDB', 'Hugging Face'] },
  { name: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'Go', 'C/C++'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Vercel'] },
];

export const achievements = [
  { title: 'LeetCode Knight', detail: '2000+ rating and 700+ problems solved.', link: 'https://leetcode.com/indrasuthar07/' },
  { title: 'CodeChef 3-Star', detail: '1600+ rating in competitive programming.', link: 'https://www.codechef.com/users/indrasuthar7' },
  { title: '1st place - Opcode Open Source', detail: 'Contributed features to a live codebase in the IIIT Bhagalpur competition with around 52 PRs.' },
  { title: '1st place - SIH internal round', detail: 'In software category, built MedNama, a HealthTech project connecting NAMASTE and ICD-11 standards.' },
];
