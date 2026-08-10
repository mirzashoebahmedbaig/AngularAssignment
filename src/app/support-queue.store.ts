import { computed, effect, Injectable, signal } from '@angular/core';

import {
  PersistedQueueFilters,
  QueueSummary,
  SupportTicket,
  TicketStatusFilter,
} from './support-queue.models';
import { INITIAL_TICKETS } from './support-queue.seed';

@Injectable({ providedIn: 'root' })
export class SupportQueueStore {
  private static readonly FILTER_STORAGE_KEY = 'support-queue-filters';

  constructor() {
    this.onPageRefreshSetFiltersFromLocalStorage();
    effect(() => {
      const updatedSnapshot: PersistedQueueFilters = {
        searchTerm: this.searchTerm(),
        selectedStatus: this.selectedStatus(),
        minimumAmount: this.minimumAmount(),
        onlyHighPriority: this.onlyHighPriority(),
      }
      this.snapshot = updatedSnapshot;

      localStorage?.setItem(SupportQueueStore.FILTER_STORAGE_KEY, JSON.stringify(this.snapshot));
    });
  }

  readonly tickets = signal<SupportTicket[]>(INITIAL_TICKETS);
  readonly searchTerm = signal('');
  readonly selectedStatus = signal<TicketStatusFilter>('all');
  readonly minimumAmount = signal(0);
  readonly onlyHighPriority = signal(false);
  readonly activeTicketId = signal<number | null>(INITIAL_TICKETS[0]?.id ?? null);

  readonly activeTicket = computed(
    () => this.tickets().find((ticket) => ticket.id === this.activeTicketId()) ?? null,
  );

  readonly visibleTickets = computed(() => {
    const filteredTickets = this.tickets().filter((ticket: SupportTicket) => {

      const matchesSearch = ticket.customer.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
        ticket.topic.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
        ticket.priority.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
        ticket.owner.toLowerCase().includes(this.searchTerm().toLowerCase());

      const matchesStatus = this.selectedStatus() === 'all' || ticket.status === this.selectedStatus();
      const matchesAmount = ticket.amount >= this.minimumAmount();
      const matchesPriority = !this.onlyHighPriority() || ticket.priority === 'high';

      return matchesStatus && matchesAmount && matchesPriority
        && matchesSearch;
    });
    return filteredTickets;
  });

  readonly summary = computed<QueueSummary>(() => ({
    total: this.tickets().length,
    visible: this.visibleTickets().length,
    highPriority: this.visibleTickets().filter((t) => t.priority === 'high').length,
    blocked: this.visibleTickets().filter((t) => t.status === 'blocked').length,
    totalAmount: this.visibleTickets().reduce((sum, ticket) => sum + ticket.amount, 0),
    nextActionLabel: this.visibleTickets().length === 0 ? 'No tickets to display' : 'Review ' + this.visibleTickets().filter((t) => t.status === 'new').length + ' newly created tickets.',
  }));

  readonly completionRatio = computed(() => this.visibleTickets().filter((t) => t.status === 'done').length / (this.visibleTickets().length));


  private snapshot: PersistedQueueFilters = {
    searchTerm: this.searchTerm(),
    selectedStatus: this.selectedStatus(),
    minimumAmount: this.minimumAmount(),
    onlyHighPriority: this.onlyHighPriority(),
  }

  onPageRefreshSetFiltersFromLocalStorage() {
    const storedSnapshot = localStorage.getItem(SupportQueueStore.FILTER_STORAGE_KEY);
    if (storedSnapshot) {
      const parsedSnapshot = JSON.parse(storedSnapshot);
      this.searchTerm.set(parsedSnapshot.searchTerm);
      this.selectedStatus.set(parsedSnapshot.selectedStatus);
      this.minimumAmount.set(parsedSnapshot.minimumAmount);
      this.onlyHighPriority.set(parsedSnapshot.onlyHighPriority);
    }
  }

  setSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  setSelectedStatus(value: TicketStatusFilter): void {
    this.selectedStatus.set(value);
  }

  setMinimumAmount(value: number): void {
    this.minimumAmount.set(value);
  }

  setOnlyHighPriority(value: boolean): void {
    this.onlyHighPriority.set(value);
  }

  selectTicket(ticketId: number): void {
    this.activeTicketId.set(ticketId);
  }

  resetFilters(): void {
    this.searchTerm.set("");
    this.selectedStatus.set('all');
    this.minimumAmount.set(0);
    this.onlyHighPriority.set(false);
    this.activeTicketId.set(INITIAL_TICKETS[0]?.id ?? null);
  }

  markActiveAsDone(): void {
    const activeTicket = this.activeTicket();
    if (activeTicket?.id) {
      this.tickets.set(
        this.tickets().map((ticket) =>
          ticket.id === activeTicket.id ? { ...ticket, status: 'done', updatedAt: new Date().toISOString() } : ticket
        )
      );
    }
  }

  addInternalNote(note: string): void {
    const activeTicket = this.activeTicket();
    if (activeTicket?.id) {
      this.tickets.set(
        this.tickets().map((ticket) =>
          ticket.id === activeTicket.id ? { ...ticket, notes: [...ticket.notes, note] } : ticket
        )
      );
    }
  }
}


