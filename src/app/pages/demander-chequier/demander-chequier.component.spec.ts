import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemanderChequierComponent } from './demander-chequier.component';

describe('DemanderChequierComponent', () => {
  let component: DemanderChequierComponent;
  let fixture: ComponentFixture<DemanderChequierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemanderChequierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemanderChequierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
