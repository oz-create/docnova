import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Invoice } from '../../features/invoices/invoiceTypes';


const detailsSlice = createSlice({
  name: 'details',
  initialState:{} as Invoice,
  reducers: {
    setDetailsData: (_, action: PayloadAction<Invoice>) => {
      return action.payload; 
    },
  },
});

export const { 
setDetailsData
} = detailsSlice.actions;

export default detailsSlice.reducer;