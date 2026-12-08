import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { ApiService } from '../shared/api.service';
import { Produit } from '../shared/produit.modal';


@Component({
  selector: 'app-gestion-produits',
  templateUrl: './gestion-produit.component.html',
  styleUrls: ['./gestion-produit.component.css']
})
export class GestionProduitsComponent implements OnInit, OnDestroy {

  products: Produit[] = [];
  allProducts: Produit[] = [];
  filteredList: Produit[] = [];

  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 4;
  totalProducts: number = 0;
  totalPages: number = 0;
  isLoading: boolean = false;
  errorMessage: string = '';

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();
  router: any;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadProducts();
    this.setupSearchDebounce();
    
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  setupSearchDebounce(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(term => {
      this.searchTerm = term;
      this.filterProducts();
    });
  }

  

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.apiService.getProducts().pipe(takeUntil(this.destroy$)).subscribe({
      next: (res: Produit[]) => {
        this.allProducts = res;
        this.filteredList = [...this.allProducts];

        this.totalProducts = this.filteredList.length;
        this.totalPages = Math.ceil(this.totalProducts / this.pageSize);
        this.currentPage = 1;

        this.getPaginatedProducts();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.errorMessage = 'Erreur lors du chargement des produits.';
        this.isLoading = false;
      }
    });
  }

  getPaginatedProducts() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.products = this.filteredList.slice(startIndex, endIndex);
  }

  onSearchInput(term: string): void {
    this.searchSubject.next(term);
  }

  filterProducts() {
    const term = this.searchTerm.toLowerCase();

    this.filteredList = this.allProducts.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );

    this.totalProducts = this.filteredList.length;
    this.totalPages = Math.ceil(this.totalProducts / this.pageSize);
    this.currentPage = 1;
    this.getPaginatedProducts();
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.getPaginatedProducts();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.getPaginatedProducts();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.getPaginatedProducts();
    }
  }

  deleteProduct(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.apiService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => console.error(err)
      });
    }
  }

  editProduct(product: Produit): void {
    this.router.navigate(['/new-produit'], { queryParams: { id: product.id } });
  }

  trackByProductId(index: number, product: Produit): string {
    return product.id;
  }

  get pages(): number[] {
    const maxPagesToShow = 5;
    const half = Math.floor(maxPagesToShow / 2);
    let start = Math.max(1, this.currentPage - half);
    let end = Math.min(this.totalPages, start + maxPagesToShow - 1);

    if (end - start + 1 < maxPagesToShow) {
      start = Math.max(1, end - maxPagesToShow + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }
}
