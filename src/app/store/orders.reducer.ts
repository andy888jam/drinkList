import { createReducer, on } from '@ngrx/store';

import { saveOrder, deleteOrder, set } from './orders.actions';
import { type Order } from './../orders/orders.model';

// reducer is a function that contains the real logic
// it decides the new state according to actions
// in other words, it's just a function that takes some data as input and spits out the updated state

const initialState: Order[] = [];

export const ordersReducer = createReducer(
  initialState,
  on(saveOrder, (state, action) => [...state, action.order]),
  on(saveOrder, (state, action) => {
    const existingIndex = state.findIndex((o) => o.id === action.order.id);
    if (existingIndex >= 0) {
      return state.map((item) =>
        item.id === action.order.id ? { ...action.order } : item
      );
    } else {
      return [...state, action.order];
    }
  }),
  on(set, (state, action) => action.orders)
);
