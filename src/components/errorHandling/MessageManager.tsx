import React, { useImperativeHandle, forwardRef } from 'react';
import { message } from 'antd';
import { AxiosError } from 'axios';

export interface MessageManagerRef {
  showError: (error: AxiosError | any) => void;
}

const MessageManager = forwardRef<MessageManagerRef, {}>((props, ref) => {

    const [messageApi, contextHolder] = message.useMessage();

    const showError = (error: AxiosError | any) => {
        let errorMsg = '';

        if (error.response) {
            const { status, data } = error.response;
            if (data?.errorMessage) {
                errorMsg = data.errorMessage;
            } else if (typeof data === 'string') {
                errorMsg = data;
            } else {
                errorMsg = `Bir hata oluştu (Kod: ${status})`;
            }

        } else if (error.request) {
            errorMsg = 'Sunucuya ulaşılamadı. Lütfen bağlantınızı kontrol edin.';
        } else {
            errorMsg = 'Bir hata oluştu. Lütfen tekrar deneyin.';
        }

        console.error("Gösterilen Hata:", errorMsg);
        messageApi.error(errorMsg, 3);
    };

    useImperativeHandle(ref, () => ({
        showError
    }));

    return (
        <>
            {contextHolder}
        </>
    );
});

export default MessageManager;

export const globalMessageRef = React.createRef<MessageManagerRef>();

export const callGlobalError = (error: AxiosError | any) => {
    globalMessageRef.current?.showError(error);
};