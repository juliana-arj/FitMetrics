import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TmbPage } from './tmb.page';

describe('TmbPage', () => {
  let component: TmbPage;
  let fixture: ComponentFixture<TmbPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TmbPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
