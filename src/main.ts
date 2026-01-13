import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';

import { AppComponent } from './app/app.component';
import { ordersReducer } from "./app/store/orders.reducer";
import { provideEffects } from '@ngrx/effects'
import { OrderEffects } from './app/store/order.effects';

// state tree
bootstrapApplication(AppComponent, {
    providers: [provideStore({ order: ordersReducer }), provideEffects([OrderEffects])]
})
    .catch((err) => console.error(err));
