import { createSlice } from "@reduxjs/toolkit";
import { getProductById } from "../../data/catalog";

function lineIdFor(productId, size, color) {
  return `${productId}::${size}::${color}`;
}

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const {
        productId,
        qty = 1,
        size = "Standard",
        color = "As shown",
      } = action.payload;
      const p = getProductById(String(productId));
      if (!p) return;
      const lineId = lineIdFor(p.id, size, color);
      const existing = state.items.find((i) => i.lineId === lineId);
      if (existing) {
        existing.qty += qty;
      } else {
        state.items.push({
          lineId,
          productId: p.id,
          name: p.name,
          size,
          color,
          price: p.priceNow,
          qty,
          img: p.img,
        });
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.lineId !== action.payload);
    },
    setCartQty(state, action) {
      const { lineId, qty } = action.payload;
      const i = state.items.findIndex((x) => x.lineId === lineId);
      if (i === -1) return;
      if (qty < 1) {
        state.items.splice(i, 1);
      } else {
        state.items[i].qty = qty;
      }
    },
  },
});

export const { addToCart, removeFromCart, setCartQty } = cartSlice.actions;
export default cartSlice.reducer;
