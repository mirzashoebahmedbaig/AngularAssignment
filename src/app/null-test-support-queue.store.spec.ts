import { TestBed } from '@angular/core/testing';

jest.mock('./support-queue.seed', () => ({
  INITIAL_TICKETS: [],
}));

import { SupportQueueStore } from './support-queue.store';


describe('SupportQueueStore', () => {
  let store: SupportQueueStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [], // empty
      providers: [SupportQueueStore],
    });

    store = TestBed.inject(SupportQueueStore);
  });

  it('should initialize activeTicketId as null when no tickets exist', () => {
    expect(store.activeTicketId()).toBeNull();
  });

  it('should set activeTicketId as null when reset', () => {
    store.resetFilters();
    expect(store.activeTicketId()).toBeNull();
  })

});