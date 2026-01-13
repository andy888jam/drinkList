import { Injectable } from "@angular/core";

import { type DrinkOptions } from "./orders.model";
import { type DrinkType, type Size } from "./orders.model";
import { type Order } from "./orders.model";

import { BehaviorSubject } from "rxjs";
import { map } from 'rxjs/operators';


@Injectable({
    providedIn: 'root'
})

export class DrinksService {
    // data: drink and ice/sugar map
    readonly optionMap = {
        margarita: {
            ice: ['more-ice', 'less-ice'],
            sugar: ['50%']
        },
        martini: {
            ice: ['more-ice'],
            sugar: ['100%', '50%']
        },
        screwdriver: {
            ice: ['more-ice', 'less-ice', 'ice-free'],
            sugar: ['100%', '50', '0%']
        },
        mojito: {
            ice: ['ice-free'],
            sugar: [ '0%']
        }
    }

    // data: drink and size map
    readonly priceMap = {
        margarita: {
            s: "200",
            m: "400",
            l: "600",
        },
        martini: {
            s: "230",
            m: "430",
            l: "630",
        },
        screwdriver: {
            s: "380",
            m: "580",
            l: "780",
        },
        mojito: {
            s: "270",
            m: "470",
            l: "670",
        }
    }

    // use RxJS to calculate total price
    ordersSubject = new BehaviorSubject<Order[]>([]);
    orders$ = this.ordersSubject.asObservable();
    totalPrice$ = this.orders$.pipe(
        map(orders => {
            return orders.reduce((sum, order) => {
                const p = parseFloat(order.price);
                return sum + (isNaN(p) ? 0 : p);
            }, 0);
        })
    );

    // trigger the sum up action
    updateOrders(orders: Order[]) {
        this.ordersSubject.next([...orders]);
    }


    // get the ice/sugar by drink type
    getOptions(drinkType: DrinkType): DrinkOptions {
        return this.optionMap[drinkType]
    }

    // get the price by drink type/size
    getPrice(drinkType: DrinkType, size: Size) {
        return this.priceMap[drinkType][size]
    }
}