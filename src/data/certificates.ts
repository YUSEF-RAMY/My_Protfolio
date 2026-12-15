export type CertType = 'pdf' | 'image';

export interface Certificate {
  title: string;
  issuer: string;
  category: 'Cloud' | 'Development' | 'AI' | 'Other';
  year: string;
  file: string;
  type: CertType;
  highlight?: string;
}

const certBase = '/Certificates /';
const thumbBase = '/Certificates /thumbs/';

export const cvPath = '/CV/Yusef_Ramy_28CV.pdf';

export const certificates: Certificate[] = [
  { title: 'Cloud Architecting', issuer: 'AWS Academy', category: 'Cloud', year: '2025', file: 'AWS_Cloud_Architecting.pdf', type: 'pdf', highlight: 'AWS' },
  { title: 'Cloud Foundations', issuer: 'AWS Academy', category: 'Cloud', year: '2025', file: 'AWS_Cloud_Foundations.pdf', type: 'pdf', highlight: 'AWS' },
  { title: 'Cloud Security Foundations', issuer: 'AWS Academy', category: 'Cloud', year: '2025', file: 'aws-academy-graduate-cloud-security-foundations-tra.png', type: 'image', highlight: 'Badge' },
  { title: 'DevOps Program', issuer: 'DEPI', category: 'Cloud', year: '2025', file: 'Depi_DevOps.pdf', type: 'pdf' },
  { title: 'Red Hat System Admin I', issuer: 'Red Hat', category: 'Cloud', year: '2025', file: 'redhat_admin_1.pdf', type: 'pdf' },
  { title: 'Red Hat System Admin II', issuer: 'Red Hat', category: 'Cloud', year: '2025', file: 'redhat_admin_2.pdf', type: 'pdf' },
  { title: 'Cloud Essentials', issuer: 'Huawei', category: 'Cloud', year: '2024', file: 'HUAWEI Cloud Essentials.jpg', type: 'image' },
  { title: 'Cloud & NTI Training', issuer: 'NTI', category: 'Cloud', year: '2024', file: 'Cloud NTI_.pdf', type: 'pdf', highlight: '97%' },

  { title: 'Backend PHP & Laravel', issuer: 'ITI', category: 'Development', year: '2024', file: 'ITI_Backend_PHP & Laravel.jpg', type: 'image' },
  { title: 'Full Stack Development', issuer: 'CCIC Mansoura University', category: 'Development', year: '2024', file: 'CCIC_Mansoura_University_CS_Full_Stack_Dev.jpg', type: 'image' },
  { title: 'English & IT', issuer: 'DEPI', category: 'Development', year: '2024', file: 'Depi_EN.pdf', type: 'pdf' },
  { title: 'Full Stack Development', issuer: 'DTC Mansoura University', category: 'Development', year: '2023', file: 'DTC_Mansoura_University_Full_Stack_Dev.jpg', type: 'image' },
  { title: 'Python Programming', issuer: 'ITI Mahara-Tech', category: 'Development', year: '2023', file: 'Python ITI Mahara-Tech.pdf', type: 'pdf' },

  { title: 'Building LLM Applications', issuer: 'NVIDIA', category: 'AI', year: '2025', file: 'NVIDIA__Building LLM Applications.pdf', type: 'pdf' },
  { title: 'AI for All: Basics to GenAI', issuer: 'NVIDIA', category: 'AI', year: '2025', file: 'NVIDIA__AI for All From Basics to GenAI Practice_AI for All Certificate.pdf', type: 'pdf' },
  { title: 'Generative AI Summer Training', issuer: 'NVIDIA', category: 'AI', year: '2024', file: 'NVIDIA Generative AI Summer Training.jpg', type: 'image' },

  { title: 'IT & English Program', issuer: 'American University (AUPC)', category: 'Other', year: '2023', file: 'American_University__A.U.P.C__IT & English.jpg', type: 'image' },
  { title: 'Computer Basics & Office 2010', issuer: 'London Academy', category: 'Other', year: '2022', file: 'London_Academy_Basics_Computer__Office_2010.jpg', type: 'image' },
  { title: 'Electronic Chip Maintenance', issuer: 'Ministry of Trade & Industry', category: 'Other', year: '2022', file: 'EAES__Ministry Of Trade & Industry__Electronic chip maintenance.jpg', type: 'image' },
];

export const categories = ['All', 'Cloud', 'Development', 'AI', 'Other'] as const;

export const fileUrl = (cert: Certificate) => encodeURI(`${certBase}${cert.file}`);

export const thumbUrl = (cert: Certificate) => {
  if (cert.type === 'image') return encodeURI(`${certBase}${cert.file}`);
  const jpg = cert.file.replace(/\.pdf$/i, '.jpg');
  return encodeURI(`${thumbBase}${jpg}`);
};

export const sortedCertificates = [...certificates].sort((a, b) => {
  if (b.year !== a.year) return Number(b.year) - Number(a.year);
  return a.title.localeCompare(b.title);
});
