import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../shared/api.service';
import { Produit } from '../shared/produit.modal';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-ajout-produit',
  templateUrl: './ajout-produit.component.html',
  styleUrls: ['./ajout-produit.component.css']
})
export class AjoutProduitComponent implements OnInit {

  productForm: FormGroup;
  isEditMode = false;
  currentProductId: string | null = null;
  title = 'Ajouter un Nouveau Produit';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0.01)]],
      currency: ['USD', Validators.required], 
      stock: [1, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      images: [''] 
    });
  }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEditMode = true;
        this.currentProductId = id;
        this.title = 'Modifier/Détails du Produit'; 
        this.loadProductForEdit(id); 
      }
    });
  }
  
  
  loadProductForEdit(id: string): void {
    this.apiService.getProductById(id).subscribe(product => {
      if (product) {
        this.productForm.patchValue({
          name: product.name,
          description: product.description,
          price: product.price,
          currency: product.currency,
          stock: product.stock,
          category: product.category,
          images: product.images.join(', ')
        });
      } else {
        console.error(`Product with ID ${id} not found.`);
        this.router.navigate(['/gestion-produits']); // Rediriger si non trouvé
      }
    });
  }
  onSubmit(): void {
    if (this.productForm.invalid) {
      alert('Veuillez remplir tous les champs requis.');
      return;
    }

    const formValue = this.productForm.value;
    const newProduct: Produit = {
      id: this.isEditMode ? this.currentProductId! : `prod${Date.now()}`,
      name: formValue.name,
      description: formValue.description,
      price: formValue.price,
      currency: formValue.currency,
      stock: formValue.stock,
      category: formValue.category,
      images: formValue.images.split(',').map((img: string) => img.trim()).filter((img: string) => img.length > 0)
    };

    const saveObservable = this.isEditMode
      ? this.apiService.updateProduct(newProduct)
      : this.apiService.addProduct(newProduct);

    saveObservable.subscribe({
      next: () => {
        alert(this.isEditMode ? 'Produit modifié avec succès!' : 'Produit ajouté avec succès!');
        this.router.navigate(['/gestion-produits']);
      },
      error: (err) => {
        console.error('Erreur lors de la sauvegarde:', err);
        alert(`Erreur lors de la sauvegarde: ${err.message}`);
      }
    });
  }
}