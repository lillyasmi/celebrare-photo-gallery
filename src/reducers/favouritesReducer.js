export const initialState = {
  favourites: JSON.parse(localStorage.getItem("favourites")) || [],
};

export function favouritesReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_FAV":
      const exists = state.favourites.find(
        (item) => item.id === action.payload.id,
      );

      let updated;

      if (exists) {
        updated = state.favourites.filter(
          (item) => item.id !== action.payload.id,
        );
      } else {
        updated = [...state.favourites, action.payload];
      }

      localStorage.setItem("favourites", JSON.stringify(updated));

      return { favourites: updated };

    default:
      return state;
  }
}
