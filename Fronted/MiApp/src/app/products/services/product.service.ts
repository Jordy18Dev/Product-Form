import { Injectable } from '@angular/core';
import { Product } from '../product';
import { map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products:Product[]=[
    {
      id:1,
      name:'Mesa comedor',
      description:'Excelente para comer ',
      price:200
    },
    {
      id:2,
      name:'Zapatos adidas',
      description:'Ideales para hacer deporte',
      price:300
    }


  ]

  private url:string='http://localhost:8081/products'
  constructor(private http: HttpClient) { }

  findAll(): Observable<Product[]> {
    return this.http.get<any>(this.url).pipe(
      map(response => {
        console.log(response); // Esto te ayudará a ver qué datos estás recibiendo
        return response._embedded ? response._embedded.products : []; // Verifica si _embedded existe
      })
    );
  }
  

  create(product:Product):Observable<Product>{
    return this.http.post<Product>(this.url,product);
  }

  update(product:Product):Observable<Product>{
    return this.http.put<Product>(`${this.url}/${product.id}`,product);
  }

  remove(id:number): Observable<void>{
    return this.http.delete<void>(`${this.url}/${id}`)
  }

}


