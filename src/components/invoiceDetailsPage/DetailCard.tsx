import React, { useState, useEffect } from "react";
import { Card, Descriptions, Tag, Typography, Divider } from "antd";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import type { Invoice } from "../../features/invoices/invoiceTypes";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";

const { Title } = Typography;

const DetailCard: React.FC = () => {
  const { t } = useTranslation();
  const details = useSelector((state: RootState) => state.details) as Invoice | null;

  const [columns, setColumns] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      setColumns(window.innerWidth < 768 ? 1 : 2);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!details) {
    return (
      <Card>
        <Title level={5} style={{ margin: 0, color: "var(--dark-blue)" }}>
          {t('invoiceWarn')}
        </Title>
      </Card>
    );
  }

  const statusColor =
    details.status === "SAVED_AS_ZUGFERD"
      ? "var(--middle-dark-blue)"
      : details.status === "SAVED_AS_PDF"
      ? "var(--green)"
      : "default";

  return (
    <Card
      variant="outlined"
      style={{
        maxWidth: 900,
        margin: "1rem auto",
        boxShadow: "0 4px 12px var(--dark-shadow-black)",
        borderRadius: 12,
        padding: "1rem",
        width: "95%",
      }}
      title={
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          padding: "1rem 0"
        }}>
          <Title level={4} style={{ margin: 0, display: "inline-block", flex: "1 1 auto" }}>
            {t('invoiceNumber')}: {details.invoiceNumber}
          </Title>
          <Tag color={statusColor} style={{ marginTop: window.innerWidth < 768 ? 8 : 0 }}>
            {details.status}
          </Tag>
        </div>
      }
    >
      <Divider orientation="left">{t('generalInfo')}</Divider>
      <Descriptions bordered column={columns} size="middle">
        <Descriptions.Item label={t('documentType')}>{details.documentType}</Descriptions.Item>
        <Descriptions.Item label={t('typeCode')}>{details.typeCode}</Descriptions.Item>
        <Descriptions.Item label={t('source')}>{details.source}</Descriptions.Item>
        <Descriptions.Item label={t('type')}>{details.type}</Descriptions.Item>
        <Descriptions.Item label={t('createdTime')}>
          {dayjs(details.createdTime).format("DD/MM/YYYY HH:mm")}
        </Descriptions.Item>
        <Descriptions.Item label={t('lastUpdatedTime')}>
          {dayjs(details.lastUpdatedTime).format("DD/MM/YYYY HH:mm")}
        </Descriptions.Item>
        <Descriptions.Item label={t('issueDate')}>
          {dayjs(details.issueDate).format("DD/MM/YYYY")}
        </Descriptions.Item>
        <Descriptions.Item label={t('dueDate')}>
          {details.dueDate ? dayjs(details.dueDate).format("DD/MM/YYYY") : "-"}
        </Descriptions.Item>
      </Descriptions>

      <Divider orientation="left">{t('supplierInformation')}</Divider>
      <Descriptions bordered column={columns} size="middle">
        <Descriptions.Item label={t('supplierName')}>{details.supplierName}</Descriptions.Item>
        <Descriptions.Item label={t('supplierCountryCode')}>{details.supplierCountryCode}</Descriptions.Item>
        <Descriptions.Item label={t('supplierVat')}>{details.supplierVat}</Descriptions.Item>
      </Descriptions>

      <Divider orientation="left">{t('customerInformation')}</Divider>
      <Descriptions bordered column={columns} size="middle">
        <Descriptions.Item label={t('customerName')}>{details.customerName}</Descriptions.Item>
        <Descriptions.Item label={t('customerId')}>{details.customerId}</Descriptions.Item>
        <Descriptions.Item label={t('customerCountryCode')}>{details.customerCountryCode}</Descriptions.Item>
        <Descriptions.Item label={t('customerVat')}>{details.customerVat}</Descriptions.Item>
      </Descriptions>

      <Divider orientation="left">{t('amountInformation')}</Divider>
      <Descriptions bordered column={columns} size="middle">
        <Descriptions.Item label={t('taxExclusiveAmount')}>
          {details.taxExclusiveAmount.toLocaleString("tr-TR")} €
        </Descriptions.Item>
        <Descriptions.Item label={t('taxInclusiveAmount')}>
          {details.taxInclusiveAmount.toLocaleString("tr-TR")} €
        </Descriptions.Item>
        <Descriptions.Item label={t('payableAmount')}>
          {details.payableAmount.toLocaleString("tr-TR")} €
        </Descriptions.Item>
        <Descriptions.Item label={t('currency')}>{details.currency}</Descriptions.Item>
      </Descriptions>

      <Divider orientation="left">{t('paymentInformation')}</Divider>
      <Descriptions bordered column={columns} size="middle">
        <Descriptions.Item label={t('paymentStatus')}>
          <Tag color="purple">
            {details.paymentDetails?.paymentStatus === "SENT" ? t('paymentStatusSent') : details.paymentDetails?.paymentStatus || "-"}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t('totalAmount')}>
          {details.paymentDetails?.totalAmount?.toLocaleString("tr-TR")} €
        </Descriptions.Item>
        <Descriptions.Item label={t('paidAmount')}>
          {details.paymentDetails?.paidAmount?.toLocaleString("tr-TR")} €
        </Descriptions.Item>
        <Descriptions.Item label={t('remainingAmount')}>
          {details.paymentDetails?.remainingAmount?.toLocaleString("tr-TR")} €
        </Descriptions.Item>
        <Descriptions.Item label={t('paymentDate')}>
          {details.paymentDetails?.paymentDate || "-"}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
};

export default DetailCard;
