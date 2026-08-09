import { TestBed } from '@angular/core/testing';

import { SupportQueueStore } from './support-queue.store';

describe('SupportQueueStore assignment', () => {
  let store: SupportQueueStore;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({});
    store = TestBed.inject(SupportQueueStore);
  });

  it('filters visible tickets using every active filter signal', () => {
    store.setSearchTerm('card');
    store.setSelectedStatus('in-progress');
    store.setMinimumAmount(10000);
    store.setOnlyHighPriority(true);

    expect(store.visibleTickets().map((ticket) => ticket.id)).toEqual([104]);
  });

  it('derives the queue summary from the current ticket state', () => {
    expect(store.summary()).toEqual({
      total: 6,
      visible: 6,
      highPriority: 3,
      blocked: 1,
      totalAmount: 65000,
      nextActionLabel: 'Review 2 newly created tickets.',
    });
  });

  it('computes the completion ratio from finished tickets', () => {
    expect(store.completionRatio()).toBeCloseTo(1 / 6, 5);
  });

  it('marks the selected ticket as done without mutating the rest of the collection', () => {
    store.selectTicket(104);
    store.markActiveAsDone();

    expect(store.activeTicket()?.status).toBe('done');
    expect(store.tickets().filter((ticket) => ticket.status === 'done')).toHaveLength(2);
  });

  it('adds a note to the active ticket and persists the filter snapshot', () => {
    store.setSearchTerm('luna');
    store.setOnlyHighPriority(true);
    store.addInternalNote('Called customer back before lunch.');

    expect(store.activeTicket()?.notes.at(-1)).toBe('Called customer back before lunch.');
    expect(localStorage.getItem('support-queue-filters')).toBe(
      JSON.stringify({
        searchTerm: 'luna',
        selectedStatus: 'all',
        minimumAmount: 0,
        onlyHighPriority: true,
      }),
    );
  });
});