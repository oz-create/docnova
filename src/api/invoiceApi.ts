import axiosClient from "./axiosClient"
import type { Dayjs } from "dayjs";

export const InvoiceApi = {
    getInvoices : async (
        page: number, 
        size: number, 
        startDate?: Dayjs, 
        endDate?: Dayjs
    ) => {
        const response = await axiosClient.post("/invoice/search",
            {
                companyId:"01c880ca-46b5-4699-a477-616b84770071",
                documentType:"OUTGOING",
                startDate: startDate ? startDate.toISOString() : undefined,
                endDate: endDate ? endDate.toISOString() : undefined,
                page,
                size,
                referenceDocument:"",
                type:null,
                status:null,
                paymentStatus:null
            }
        )
        return response;
    }
}
