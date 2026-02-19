import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule],
  providers: [CustomerService],
  templateUrl: './customers.html',
  styleUrls: ['./customers.css'],
})
export class Customers implements OnInit {
  customers: Customer[] = [];

  constructor(
    private customerService: CustomerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('Customers component initialized');
    this.loadCustomers();
  }

  loadCustomers(): void {
    console.log('Loading customers...');
    this.customerService.getAllCustomers().subscribe({
      next: (data) => {
        console.log('Customers data received:', data);
        this.customers = data;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error) => {
        console.error('Error loading customers:', error);
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }
}
