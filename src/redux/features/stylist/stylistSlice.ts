import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import { IStylist } from "@/types";

interface StylistState {
  // The stylist card the user clicked — shown on the details page.
  selectedStylist: IStylist | null;
  // Favourited stylists — persisted and shown on the saved stylists page.
  favorites: IStylist[];
}

const initialState: StylistState = {
  selectedStylist: null,
  favorites: [],
};

const stylistSlice = createSlice({
  name: "stylist",
  initialState,
  reducers: {
    setSelectedStylist: (state, action: PayloadAction<IStylist>) => {
      state.selectedStylist = action.payload;
    },
    clearSelectedStylist: (state) => {
      state.selectedStylist = null;
    },
    // Add when missing, remove when already present.
    toggleFavorite: (state, action: PayloadAction<IStylist>) => {
      const exists = state.favorites.some(
        (item) => item._id === action.payload._id
      );
      if (exists) {
        state.favorites = state.favorites.filter(
          (item) => item._id !== action.payload._id
        );
      } else {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(
        (item) => item._id !== action.payload
      );
    },
  },
});

export const {
  setSelectedStylist,
  clearSelectedStylist,
  toggleFavorite,
  removeFavorite,
} = stylistSlice.actions;

// Selectors
export const selectSelectedStylist = (state: RootState) =>
  state.stylist.selectedStylist;
export const selectFavorites = (state: RootState) => state.stylist.favorites;
export const selectIsFavorite = (id?: string) => (state: RootState) =>
  id ? state.stylist.favorites.some((item) => item._id === id) : false;

export default stylistSlice.reducer;
