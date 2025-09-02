export type Contact = {
  id: string;
  name: string;
  avatarUrl: string;
  hint: string;
};

export type Incident = {
  id:string;
  description: string;
  location: string;
  tags: string[];
  timestamp: string;
  isPublic: boolean;
};

export type SupportService = {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
};
