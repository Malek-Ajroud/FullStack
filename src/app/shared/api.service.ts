import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from './produit.modal'; 

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  // URL de l'API JSON Server
  private baseURL = 'http://localhost:3000/produits';

  constructor(private http: HttpClient) { }

  // Récupérer tous les produits
  getProducts(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.baseURL);
  }

  // Récupérer un produit par ID
  getProductById(id: string): Observable<Produit> {
    return this.http.get<Produit>(`${this.baseURL}/${id}`);
  }

  // Ajouter un produit
  addProduct(product: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.baseURL, product);
  }

  // Mettre à jour un produit
  updateProduct(updatedProduct: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.baseURL}/${updatedProduct.id}`, updatedProduct);
  }

  // Supprimer un produit
  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.baseURL}/${id}`);
  }
}