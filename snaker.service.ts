import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Sneaker {
  id: number;
  model_name: string;
  colorway: string;
  sizes: string;
  sizesList: string[];
  price: string | number;
  stock: number;
  image_url: string;
}

export interface OrderPayload {
  customer_name: string;
  sneaker_id: number;
  size_selected: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class SneakerService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getSneakers(): Observable<Sneaker[]> {
    return this.http.get<Sneaker[]>(`${this.apiUrl}/sneakers`);
  }

  createOrder(order: OrderPayload): Observable<{ message: string; orderId: number; total: number }> {
    return this.http.post<{ message: string; orderId: number; total: number }>(
      `${this.apiUrl}/orders`,
      order
    );
  }
}