export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Application {
  id: number;
  name: string;
  email: string;
  role: string;
  status: ApplicationStatus;
  skills: string[];
}

// Payload sent when creating an application; the server assigns id and status
export type NewApplication = Omit<Application, 'id' | 'status'>;
