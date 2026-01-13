import { createReducer, on } from "@ngrx/store";

import { saveOrder, deleteOrder, set } from "./orders.actions";
import { type Order } from "./../orders/orders.model"

// reducer is a function that contains the real logic
// it decides the new state according to actions
// in other words, it's just a function that takes some data as input and spits out the updated state

const initialState: Order[] = []

export const ordersReducer = createReducer(
    initialState,
    on(saveOrder, (state, action) => action.orders),
    on(deleteOrder, (state, action) => action.orders),
    on(set, (state, action) => action.orders)
);