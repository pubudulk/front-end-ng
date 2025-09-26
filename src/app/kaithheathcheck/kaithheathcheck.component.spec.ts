import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KaithheathcheckComponent } from './kaithheathcheck.component';

describe('KaithheathcheckComponent', () => {
  let component: KaithheathcheckComponent;
  let fixture: ComponentFixture<KaithheathcheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KaithheathcheckComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(KaithheathcheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
