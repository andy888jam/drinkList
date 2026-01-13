import { createAction, props } from '@ngrx/store';

import { type Order } from "./../orders/orders.model"

// actions is used to trigger the state change
// it only describes intention, and it won't execute any logic or change data directly

export const init = createAction('[Counter Init]');

export const set = createAction('[Order] Set', props<{ orders: Order[] }>());

export const saveOrder = createAction(
  '[Order] Save',
  props<{ orders: Order[] }>()
);
export const deleteOrder = createAction(
  '[Order] Delete',
  props<{ orders: Order[] }>()
);
