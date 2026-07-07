export type Role = 'admin' | 'client';

export const PROJECT_STATUSES = [
  'discovery',
  'design',
  'development',
  'review',
  'delivered',
  'maintenance',
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PAYMENT_STATUSES = ['pending', 'partial', 'paid'] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export type Profile = {
  id: string;
  full_name: string | null;
  role: Role;
  company: string | null;
  created_at: string;
};

export type Project = {
  id: string;
  client_id: string | null;
  title: string;
  vertical: string | null;
  status: ProjectStatus;
  description: string | null;
  demo_link: string | null;
  live_link: string | null;
  hosting_provider: string | null;
  hosting_domain: string | null;
  hosting_notes: string | null;
  price: number | null;
  payment_status: PaymentStatus;
  delivery_date: string | null;
  created_at: string;
  updated_at: string;
};

export type ProjectWithClient = Project & {
  client: Pick<Profile, 'id' | 'full_name' | 'company'> | null;
};

export type ProjectUpdate = {
  id: string;
  project_id: string;
  author_id: string | null;
  message: string;
  created_at: string;
};

export type Deliverable = {
  id: string;
  project_id: string;
  label: string;
  url: string | null;
  is_complete: boolean;
};

export type Inquiry = {
  id: string;
  name: string;
  company: string | null;
  service: string | null;
  budget: string | null;
  message: string;
  created_at: string;
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  discovery: 'Discovery',
  design: 'Design',
  development: 'Development',
  review: 'Review',
  delivered: 'Delivered',
  maintenance: 'Maintenance',
};
