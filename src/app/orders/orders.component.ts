import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { DropdownComponent } from '../shared/dropdown/dropdown.component';

import { type Order } from './orders.model';

import { DrinksService } from './orders.service';

import { selectOrder, selectTotalPrice } from '../store/orders.selectors';
import { saveOrder, deleteOrder } from '../store/orders.actions';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownComponent],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent  {
  // inject
  private store = inject(Store);
  private drinksService = inject(DrinksService);

  orders$: Observable<Order[]> = this.store.select(selectOrder);
  totalPrice$ = this.store.select(selectTotalPrice);

  addDrink() {
    const newOrder: Order = {
      id: Date.now(),
      customerName: '',
      drinkType: '',
      ice: '',
      sugar: '',
      size: '',
      price: '',
      iceOptions: [],
      sugarOptions: [],
      invalid: false,
    };
    // this.orders = [...this.orders, newOrder];
    // this.drinksService.updateOrders(this.orders);
    this.store.dispatch(saveOrder({ order: newOrder }));
  }

  deleteDrink(id: number) {
    // this.orders = this.orders.filter((order) => id !== order.id);
    // this.drinksService.updateOrders(this.orders);
    this.store.dispatch(deleteOrder({ orderId: id }));
  }

  checkName(order: Order) {
    if (order.customerName == '') {
      order.invalid = true;
    } else {
      order.invalid = false;
    }
  }

  onDrinkChange(order: Order) {
    this.changeOption(order);
    this.calculatePrice(order);
  }

  changeOption(order: Order) {
    if (order.drinkType) {
      const options = this.drinksService.getOptions(order.drinkType);
      order.iceOptions = [...options.ice];
      order.sugarOptions = [...options.sugar];
    }
  }

  calculatePrice(order: Order) {
    if (order.drinkType && order.size) {
      order.price = this.drinksService.getPrice(order.drinkType, order.size);
    }
  }
}
