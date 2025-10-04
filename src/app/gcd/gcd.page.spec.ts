import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GcdPage } from './gcd.page';

describe('GcdPage', () => {
  let component: GcdPage;
  let fixture: ComponentFixture<GcdPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GcdPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
