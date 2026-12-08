import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionProduitsComponent } from './gestion-produit.component';

describe('GestionProduitComponent', () => {
  let component: GestionProduitsComponent;
  let fixture: ComponentFixture<GestionProduitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionProduitsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GestionProduitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
