import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../features/cart/cart_slice";

/**
 * Returns a function (productId, options?) that adds the catalog product and navigates to /cart.
 * @param {number|string} productId
 * @param {{ qty?: number, size?: string, color?: string }} [options]
 */
export function useAddToCart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (productId, options = {}) => {
    dispatch(
      addToCart({
        productId,
        qty: options.qty ?? 1,
        size: options.size,
        color: options.color,
      })
    );
    navigate("/cart");
  };
}
