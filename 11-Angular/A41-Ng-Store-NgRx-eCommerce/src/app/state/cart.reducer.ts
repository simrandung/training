// src/app/state/cart.reducer.ts

/*
createReducer and on are NgRx functions used to define state transitions.
addToCart and removeFromCart are action creators you've defined earlier.
Product is your model/interface representing a product item. */

import { createReducer, on } from '@ngrx/store';
import { addToCart, removeFromCart } from './cart.actions';
import { Product } from '../models/product.model';




//This initializes the cart as an empty array. No products are in the cart at the beginning
export const initialState: Product[] = [];

/*
addProduct
Accepts the previous state (array of products in cart).
Takes in the new action object containing a product.
Returns a new array with the new product appended. */
function addProduct(state: Product[], action: { product: Product }): Product[] {
  return [...state, action.product];
}


/*
removeProduct: This removes a product from the cart by its ID.
Uses Array.filter() to return a new array without the matching product.
Again, this avoids directly modifying the existing state. */
function removeProduct(state: Product[], action: { productId: number }): Product[] {
  return state.filter(function (p) {
    return p.id !== action.productId;
  });
}


/*
This creates a reducer using:
The initial cart state.
State transitions using on(...), which:
Tells NgRx how to handle addToCart → run addProduct.
Tells NgRx how to handle removeFromCart → run removeProduct. */
export const cartReducer = createReducer(
  initialState,
  on(addToCart, addProduct),
  on(removeFromCart, removeProduct)
);

