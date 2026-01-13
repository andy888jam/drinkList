import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { init } from './store/orders.actions';

import { HeaderComponent } from "./header/header.component";
import { OrdersComponent } from './orders/orders.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, OrdersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})

export class AppComponent implements OnInit {
  private store = inject(Store);
  title = 'drink-order';

  ngOnInit(): void {
    this.store.dispatch(init())
  }
}