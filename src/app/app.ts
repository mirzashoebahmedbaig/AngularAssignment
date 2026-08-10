import { CurrencyPipe, DatePipe, PercentPipe, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { SupportQueueStore } from './support-queue.store';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, DatePipe, PercentPipe, TitleCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly store = inject(SupportQueueStore);
  constructor() {
    this.store.onPageRefreshSetFiltersFromLocalStorage();
  }

  protected updateSearchTerm(event: Event): void {
    this.store.setSearchTerm((event.target as HTMLInputElement).value);
  }

  protected updateSelectedStatus(event: Event): void {
    this.store.setSelectedStatus(
      (event.target as HTMLSelectElement).value as 'all' | 'new' | 'in-progress' | 'blocked' | 'done',
    );
  }

  protected updateMinimumAmount(event: Event): void {
    this.store.setMinimumAmount(Number((event.target as HTMLInputElement).value));
  }

  protected updateOnlyHighPriority(event: Event): void {
    this.store.setOnlyHighPriority((event.target as HTMLInputElement).checked);
  }

  protected saveNote(noteInput: HTMLInputElement): void {
    const note = noteInput.value.trim();

    if (!note) {
      return;
    }

    this.store.addInternalNote(note);
    noteInput.value = '';
  }
}



