export interface Profile {
  name: string;
  title: string;
  avatarUrl: string;
  education: string[];
  currentPosition: string;
  pastRoles: string[];
  memberships: string[];
  languages: string[];
  interests: string[];
}

export interface Contact extends Profile {
  id: string;
  linkedinProfileUrl: string;
}

export interface Diplomat extends Profile {
  id: string;
  countryOfDeployment: string;
}
