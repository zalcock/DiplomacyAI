import type { Contact, Diplomat } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getAvatarUrl = (id: string | null) => {
  if (id) {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (image) {
      return image.imageUrl;
    }
  }
  // Fallback for new contacts or if ID is null
  return `https://picsum.photos/seed/${Math.random()}/100/100`;
};

export const contacts: Contact[] = [
  {
    id: '1',
    name: 'Dr. Anika Sharma',
    title: 'Chief Economist, World Trade Organization',
    avatarUrl: getAvatarUrl('avatar1'),
    linkedinProfileUrl: 'https://www.linkedin.com/in/anikasharma-example',
    education: ['PhD in Economics, London School of Economics', 'MSc in Development Studies, Oxford University'],
    currentPosition: 'Chief Economist at the World Trade Organization, focusing on digital trade policies.',
    pastRoles: ['Senior Economist, International Monetary Fund', 'Research Fellow, Brookings Institution'],
    memberships: ['Royal Economic Society', 'Council on Foreign Relations'],
    languages: ['English', 'Hindi', 'French'],
    interests: ['Classical music', 'Marathon running', '19th-century literature'],
  },
  {
    id: '2',
    name: 'Kenji Tanaka',
    title: 'CEO, CyberSecure Corp',
    avatarUrl: getAvatarUrl('avatar2'),
    linkedinProfileUrl: 'https://www.linkedin.com/in/kenjitanaka-example',
    education: ['MBA, Stanford University', 'B.Eng in Computer Science, University of Tokyo'],
    currentPosition: 'CEO of CyberSecure Corp, a leading cybersecurity firm protecting critical infrastructure.',
    pastRoles: ['Head of Cybersecurity, Mitsubishi Corporation', 'Software Engineer, Google'],
    memberships: ['IEEE Computer Society', 'Information Systems Security Association'],
    languages: ['Japanese', 'English'],
    interests: ['Go (board game)', 'Modern architecture', 'Scuba diving'],
  },
  {
    id: '3',
    name: 'Dr. Elena Ivanova',
    title: 'Director of AI Research, CERN',
    avatarUrl: getAvatarUrl('avatar3'),
    linkedinProfileUrl: 'https://www.linkedin.com/in/elenaivanova-example',
    education: ['PhD in Particle Physics, ETH Zurich', 'MSc in Physics, Moscow State University'],
    currentPosition: 'Directs the application of artificial intelligence and machine learning to analyze particle collision data at CERN.',
    pastRoles: ['Postdoctoral Researcher, MIT', 'Data Scientist, Yandex'],
    memberships: ['American Physical Society', 'Association for the Advancement of Artificial Intelligence (AAAI)'],
    languages: ['Russian', 'English', 'German'],
    interests: ['Chess', 'Mountaineering', 'Philosophy of science'],
  },
  {
    id: '4',
    name: 'Marcus Thorne',
    title: 'Founder, GreenFuture Ventures',
    avatarUrl: getAvatarUrl('avatar4'),
    linkedinProfileUrl: 'https://www.linkedin.com/in/marcusthorne-example',
    education: ['BA in Environmental Policy, Yale University'],
    currentPosition: 'Founder and Managing Partner at GreenFuture Ventures, a venture capital fund for sustainable technologies.',
    pastRoles: ['Policy Advisor, United Nations Environment Programme', 'Analyst, Goldman Sachs'],
    memberships: ['Global Impact Investing Network', 'Clean Energy for America'],
    languages: ['English', 'Spanish'],
    interests: ['Sailing', 'Organic farming', 'Jazz piano'],
  },
];

export const diplomat: Diplomat = {
  id: 'user01',
  name: 'Johnathan Miller',
  title: 'Senior Diplomat, U.S. Department of State',
  avatarUrl: getAvatarUrl('diplomat_avatar'),
  countryOfDeployment: 'Switzerland',
  education: ['MA in International Relations, Johns Hopkins SAIS', 'BA in Political Science, Yale University'],
  currentPosition: 'Senior Diplomat at the U.S. Mission in Geneva, specializing in technology and human rights policy.',
  pastRoles: ['Political Officer, U.S. Embassy Beijing', 'Desk Officer for EU Affairs, Department of State'],
  memberships: ['American Foreign Service Association', 'Council on Foreign Relations'],
  languages: ['English', 'French', 'Mandarin'],
  interests: ['History of diplomacy', 'Sailing', 'Collecting vintage maps'],
};

export const getContactById = (id: string): Contact | undefined => {
  return contacts.find(c => c.id === id);
};

export const createNewContact = (data: Omit<Contact, 'id' | 'avatarUrl'>) => {
  const newContact: Contact = {
    id: (contacts.length + 1).toString(),
    avatarUrl: `https://picsum.photos/seed/${Math.random()}/100/100`,
    ...data,
  };
  contacts.push(newContact);
  return newContact;
};


export const getDiplomatProfileAsString = (): string => {
  return `
    Name: ${diplomat.name}
    Title: ${diplomat.title}
    Current Role: ${diplomat.currentPosition}
    Education: ${diplomat.education.join(', ')}
    Past Roles: ${diplomat.pastRoles.join(', ')}
    Languages: ${diplomat.languages.join(', ')}
    Interests: ${diplomat.interests.join(', ')}
    Memberships: ${diplomat.memberships.join(', ')}
  `;
};

export const getContactProfileAsString = (contact: Contact): string => {
  return `
    Name: ${contact.name}
    Title: ${contact.title}
    Current Role: ${contact.currentPosition}
    Education: ${contact.education.join(', ')}
    Past Roles: ${contact.pastRoles.join(', ')}
    Languages: ${contact.languages.join(', ')}
    Interests: ${contact.interests.join(', ')}
    Memberships: ${contact.memberships.join(', ')}
  `;
};