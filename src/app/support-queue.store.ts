import { computed, Injectable, signal } from '@angular/core';

import {
  PersistedQueueFilters,
  QueueSummary,
  SupportTicket,
  TicketStatusFilter,
} from './support-queue.models';
import { INITIAL_TICKETS } from './support-queue.seed';

@Injectable({ providedIn: 'root' })
export class SupportQueueStore {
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
    // Assignment: replace the placeholder with a filter.
    return this.tickets();
  });

  readonly summary = computed<QueueSummary>(() => ({
    total: this.tickets().length,
    visible: this.tickets().length,
    highPriority: 0,
    blocked: 0,
    totalAmount: 0,
    nextActionLabel: 'Implement the summary derived state.',
  }));

  readonly completionRatio = computed(() => 0);

  // Assignment: persist the snapshot .
  private static readonly FILTER_STORAGE_KEY = 'support-queue-filters';
  private snapshot: PersistedQueueFilters = {};

  setSearchTerm(value: string): void {
    // Assignment: update the searchTerm.
  }

  setSelectedStatus(value: TicketStatusFilter): void {
    // Assignment: update the selectedStatus.
  }

  setMinimumAmount(value: number): void {
    // Assignment: update the minimumAmount.
  }

  setOnlyHighPriority(value: boolean): void {
    // Assignment: update the onlyHighPriority.
  }

  selectTicket(ticketId: number): void {
    // Assignment: update the activeTicket.
  }

  resetFilters(): void {
    // Assignment: reset all filters.
  }

  markActiveAsDone(): void {
    // Assignment: mark the selected ticket as done and update its timestamp.
  }

  addInternalNote(note: string): void {
    // Assignment: append the note to the active ticket using immutable state updates.
    void note;
  }
}