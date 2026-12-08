import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { AjoutProduitComponent } from './src/app/ajout-produit/ajout-produit.component';
import { GestionProduitsComponent } from './src/app/gestion-produit/gestion-produit.component';
import { AboutComponent } from './src/app/about/about.component';
import { BoutiqueEnLigneComponent } from './src/app/boutique-en-ligne/boutique-en-ligne.component';
import { CartComponent } from './src/app/cart/cart.component';


const routes: Routes = [
  { path: '', component: BoutiqueEnLigneComponent },
  { path: 'boutique-en-ligne', component: BoutiqueEnLigneComponent },
  { path: 'gestion-produits', component: GestionProduitsComponent },
  { path: 'new-produit', component: AjoutProduitComponent },
  { path: 'cart', component: CartComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [
    AppComponent,
    AjoutProduitComponent,
    GestionProduitsComponent,
    BoutiqueEnLigneComponent,
    CartComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forRoot(routes),
    AboutComponent,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
