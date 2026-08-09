export type TicketStatus = 'new' | 'in-progress' | 'blocked' | 'done';

export type TicketPriority = 'low' | 'medium' | 'high';

export type TicketStatusFilter = TicketStatus | 'all';

export interface SupportTicket {
  id: number;
  customer: string;
  topic: string;
  status: TicketStatus;
  priority: TicketPriority;
  amount: number;
  owner: string;
  updatedAt: string;
  notes: string[];
}

export interface QueueSummary {
  total: number;
  visible: number;
  highPriority: number;
  blocked: number;
  totalAmount: number;
  nextActionLabel: string;
}

export interface PersistedQueueFilters {
  searchTerm: string;
  selectedStatus: TicketStatusFilter;
  minimumAmount: number;
  onlyHighPriority: boolean;
}