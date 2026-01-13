export type DrinkType = 'margarita' | 'martini' | 'screwdriver' | 'mojito' ;

export type Size = 's' | 'm' | 'l';

export interface Order {
    id:number,
    customerName:string,
    drinkType: DrinkType | "",
    ice: string,
    sugar: string,
    size: Size | "",
    price: string,
    iceOptions:string [],
    sugarOptions: string[],
    invalid: boolean
}

export interface DrinkOptions {
    ice: string[];
    sugar: string[];
} 