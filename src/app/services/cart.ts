import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { cartProductResponse ,cartProductRequest, CartProduct , updateProduct } from '../../interfaces/carts';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private http = inject(HttpClient)

  getCart(id : string){
    return this.http.get(`https://dummyjson.com/carts/${id}`)
  }
  url = "https://dummyjson.com/products"
  getProduct():Observable<cartProductResponse>{
    return this.http.get<cartProductResponse>(this.url)
  }
  addProducts(product: cartProductRequest):Observable<cartProductRequest>{
    return this.http.post<cartProductRequest>(this.url+"/add",product)
  }
  updateProduct(id: number, product: updateProduct):Observable<updateProduct>{
    return this.http.put<updateProduct>(`${this.url}/${id}`, product)
  }
  deleteProduct(id : number){
    return this.http.delete(`${this.url}/${id}`)
  }
}
