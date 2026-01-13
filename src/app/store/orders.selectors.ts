// selector is a reader to fetch data from store whenever the components need it
// "order" was defined in store in main.ts
import { Order } from "./../orders/orders.model"
import { createSelector } from '@ngrx/store';

export const selectOrder = (state: { order: Order[] }) => state.order;

export const selectTotalPrice = createSelector(
  selectOrder,
  (orders) => orders.reduce((sum, order) => {
    const p = parseFloat(order.price);
    return sum + (isNaN(p) ? 0 : p);
  }, 0)
);
