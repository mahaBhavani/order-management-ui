import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../services/order';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  providers: [OrderService],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  orders: Order[] = [];

  constructor(
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('Orders component initialized');
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        console.log('Orders data received:', data);
        this.orders = data;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }
}
