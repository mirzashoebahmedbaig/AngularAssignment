import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the assignment heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Signals-first support queue');
  });

  it('should updateSearchTerm', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const event = {
      target: { value: 'invoice' },
    } as unknown as Event;
    (app as any).updateSearchTerm(event);
    expect(app['store'].searchTerm()).toBe('invoice');
  });

  it('should updateSelectedStatus', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const event = {
      target: { value: 'in-progress' },
    } as unknown as Event;
    (app as any).updateSelectedStatus(event);
    expect(app['store'].selectedStatus()).toBe('in-progress');
  });
  
  it('should updateMinimumAmount', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const event = {
      target: { value: '5000' },
    } as unknown as Event;
    (app as any).updateMinimumAmount(event);
    expect(app['store'].minimumAmount()).toBe(5000);
  });

  it('should updateOnlyHighPriority', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const event = {
      target: { checked: true },
    } as unknown as Event;
    (app as any).updateOnlyHighPriority(event);
    expect(app['store'].onlyHighPriority()).toBe(true);
  });

  it('should return null on saveNote when text is empty', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const note = { value: '' } as HTMLInputElement;
    (app as any).saveNote(note);
    expect(app['store'].tickets()[0].notes).not.toContain(note.value);
  });

  it('should saveNote', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const noteText = 'This is a test note';
    const note = { value: noteText } as HTMLInputElement;
    (app as any).saveNote(note);
    console.log(app['store'].tickets()[0].notes)
    expect(app['store'].tickets()[0].notes.at(-1)).toBe(noteText);
  });

  

});




