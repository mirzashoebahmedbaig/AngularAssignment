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
    this.restoreFiltersFromLocalStorage();

    effect(() => {
      const updatedSnapshot: PersistedQueueFilters = {
        searchTerm: this.searchTerm(),
        selectedStatus: this.selectedStatus(),
        minimumAmount: this.minimumAmount(),
        onlyHighPriority: this.onlyHighPriority(),
      };

      localStorage?.setItem(SupportQueueStore.FILTER_STORAGE_KEY, JSON.stringify(updatedSnapshot));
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
    const normalizedSearchTerm = this.searchTerm().toLowerCase();
    const status = this.selectedStatus();
    const minimumAmount = this.minimumAmount();
    const onlyHighPriority = this.onlyHighPriority();

    const filteredTickets = this.tickets().filter((ticket: SupportTicket) => {
      const matchesSearch =
        ticket.customer.toLowerCase().includes(normalizedSearchTerm) ||
        ticket.topic.toLowerCase().includes(normalizedSearchTerm) ||
        ticket.priority.toLowerCase().includes(normalizedSearchTerm) ||
        ticket.owner.toLowerCase().includes(normalizedSearchTerm);

      const matchesStatus = status === 'all' || ticket.status === status;
      const matchesAmount = ticket.amount >= minimumAmount;
      const matchesPriority = !onlyHighPriority || ticket.priority === 'high';

      return matchesStatus && matchesAmount && matchesPriority && matchesSearch;
    });

    return filteredTickets;
  });

  readonly summary = computed<QueueSummary>(() => {
    const visibleTickets = this.visibleTickets();
    const newTicketCount = visibleTickets.filter((t) => t.status === 'new').length;

    return {
      total: this.tickets().length,
      visible: visibleTickets.length,
      highPriority: visibleTickets.filter((t) => t.priority === 'high').length,
      blocked: visibleTickets.filter((t) => t.status === 'blocked').length,
      totalAmount: visibleTickets.reduce((sum, ticket) => sum + ticket.amount, 0),
      nextActionLabel:
        visibleTickets.length === 0
          ? 'No tickets to display'
          : `Review ${newTicketCount} newly created tickets.`,
    };
  });

  readonly completionRatio = computed(() => {
    const visibleTickets = this.visibleTickets();
    const doneCount = visibleTickets.filter((t) => t.status === 'done').length;

    return doneCount / visibleTickets.length;
  });

  private restoreFiltersFromLocalStorage(): void {
    const storedSnapshot = localStorage?.getItem(SupportQueueStore.FILTER_STORAGE_KEY);
    if (!storedSnapshot) {
      return;
    }

    try {
      const parsedSnapshot = JSON.parse(storedSnapshot) as Partial<PersistedQueueFilters>;

      this.searchTerm.set(parsedSnapshot.searchTerm ?? '');
      this.selectedStatus.set(parsedSnapshot.selectedStatus ?? 'all');
      this.minimumAmount.set(parsedSnapshot.minimumAmount ?? 0);
      this.onlyHighPriority.set(parsedSnapshot.onlyHighPriority ?? false);
    } catch {
      localStorage?.removeItem(SupportQueueStore.FILTER_STORAGE_KEY);
    }
  }

  onPageRefreshSetFiltersFromLocalStorage(): void {
    this.restoreFiltersFromLocalStorage();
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
    this.searchTerm.set('');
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


