import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoisPage } from './dois.page';

describe('DoisPage', () => {
  let component: DoisPage;
  let fixture: ComponentFixture<DoisPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DoisPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
