export const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

export default function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const exist = state.items.find((item) => item.id === product.id);

      let updatedItems;
      if (exist) {
        updatedItems = state.items.map((item) =>
          item.id === product.id
            ? { ...item, quanttemty: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [...state.items, { ...product, quantity: 1 }];
      }

      return calc(updatedItems);
    }

    case "REMOVE_FROM_CART": {
      const updated = state.items.filter((item) => item.id !== action.payload);
      return calc(updated);
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;

      const updated = state.items
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0);

      return calc(updated);
    }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

function calc(items) {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  return { items, totalQuantity, totalPrice };
}
