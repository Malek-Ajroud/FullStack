import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoutiqueEnLigneComponent } from './boutique-en-ligne.component';

describe('BoutiqueEnLigneComponent', () => {
  let component: BoutiqueEnLigneComponent;
  let fixture: ComponentFixture<BoutiqueEnLigneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoutiqueEnLigneComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BoutiqueEnLigneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
