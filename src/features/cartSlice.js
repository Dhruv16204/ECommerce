import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const item = state.cartItems.find(
                (i) => i.id === action.payload.id
            );
            if (item) {
                item.quantity += 1;
            } else {
                state.cartItems.push({
                    ...action.payload,
                    quantity: 1,
                });
            }
        },

        removeFromCart: (state, action) => {
            const id = action.payload;
            state.cartItems = state.cartItems.filter(
                (i) => i.id !== id
            );
        },

        decrementFromCart: (state, action) => {
            const id = action.payload;
            const item = state.cartItems.find((i) => i.id === id);
            if (!item) return;

            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                state.cartItems = state.cartItems.filter((i) => i.id !== id);
            }
        },
    },
});

export const { addToCart, removeFromCart, decrementFromCart } =
    cartSlice.actions;
export default cartSlice.reducer;
