import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable, inject } from '@angular/core';
import { switchMap, tap, withLatestFrom, of } from 'rxjs';
import { Store } from '@ngrx/store';

import { saveOrder, deleteOrder, init, set } from './orders.actions';
import { selectOrder } from './orders.selectors';
import { type Order } from '../orders/orders.model';

@Injectable()
export class OrderEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);

  loadOrder = createEffect(() =>
    this.actions$.pipe(
      ofType(init),
      //
      switchMap(() => {
        const storedOrders = localStorage.getItem('orders');
        if (storedOrders) {
          const orders: Order[] = JSON.parse(storedOrders);
          // of is used to turn value into observable
          return of(set({ orders: orders }));
        }
        return of(set({ orders: [] }));
      })
    )
  );

  // we use arrow function to make sure that "this" refers to the class
  // pipe: combine different operations based on one observable
  // dispatch false: this effect does not dispatch a new action once it's done(defualt: true)
  //TODO
  saveOrder = createEffect(
    () =>
      this.actions$.pipe(
        // Operation 1 ofType(): to filter which actions we want to continue in this pipe here, which means like a dispatched action filter)
        ofType(saveOrder, deleteOrder),
        // Operation 2 withLatestFrom(): Fetch latest store state upon action
        // and it will return an array like [action, store value]
        withLatestFrom(this.store.select(selectOrder)),
        // tap operator: can register a function that will be executed that does not then not yield a new value/observable once it's done
        tap(([action, counter]) => {
          console.log("test", counter);
          localStorage.setItem('orders', JSON.stringify(counter));
        })
      ),
    { dispatch: false }
  );

  // use constructor to inject
  // actions is an observable
  // constructor(private actions$: Actions, private store: Store<{order:number}>){}
}
