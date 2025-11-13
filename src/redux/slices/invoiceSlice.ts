import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Invoice } from '../../features/invoices/invoiceTypes';

interface InvoicesState {
  InvoicesData: Invoice[];
}

const initialState: InvoicesState = {
  InvoicesData: [],
};

const invoicesSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
    setInvoicesData(state, action: PayloadAction<Invoice[]>) {
      state.InvoicesData = action.payload;
    },
  },
});

export const { 
setInvoicesData
} = invoicesSlice.actions;

export default invoicesSlice.reducer;