import { useEffect, useState } from "react";
import { Button, Table, Tag, DatePicker, Space } from "antd";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { useAppDispatch } from "../../redux/hooks";
import { setInvoicesData } from "../../redux/slices/invoiceSlice";
import { InvoiceApi } from "../../api/invoiceApi";
import type { Invoice } from "../../features/invoices/invoiceTypes";
import { setDetailsData } from "../../redux/slices/detailsSlice";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Dayjs } from "dayjs";

import enUS from 'antd/es/locale/en_US';
import trTR from 'antd/es/locale/tr_TR';

const InvoiceTable = () => {
  const invoices = useSelector((state: RootState) => state.invoices.InvoicesData);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t,i18n } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 1,
    total: 3,
  });

  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);

  useEffect(() => {
    fetchInvoices(0, pagination.pageSize);
  }, []);

const fetchInvoices = async (page: number, size: number) => {
  setLoading(true);
  try {
    const response = await InvoiceApi.getInvoices(
      page,
      size,
      startDate ?? undefined,
      endDate ?? undefined
    );

    if (response.status === 200 && response.data) {
      dispatch(setInvoicesData(response.data.invoices.content));
    }

    const paginationData = response.data.invoices;
    setPagination({
      current: paginationData.number + 1,
      pageSize: paginationData.size,
      total: paginationData.totalElements,
    });
  } catch (err) {
    console.error(`${t("invoicesError")}`, err);
  } finally {
    setLoading(false);
  }
};


  const detailClick = (record: Invoice) => {
    dispatch(setDetailsData(record));
    navigate("/details");
  };

  const columns = [
    {
      title: t("invoiceNumber"),
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: t("customerName"),
      dataIndex: "customerName",
      key: "customerName",
    },
    {
      title: t("supplierName"),
      dataIndex: "supplierName",
      key: "supplierName",
    },
    {
      title: t("status"),
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const color =
          status === "SAVED_AS_ZUGFERD"
            ? "blue"
            : status === "SAVED_AS_PDF"
            ? "green"
            : "default";
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: t("taxExclusiveAmount"),
      dataIndex: "taxExclusiveAmount",
      key: "taxExclusiveAmount",
      render: (val: number) => `${val.toLocaleString("tr-TR")} €`,
    },
    {
      title: t("taxInclusiveAmount"),
      dataIndex: "taxInclusiveAmount",
      key: "taxInclusiveAmount",
      render: (val: number) => `${val.toLocaleString("tr-TR")} €`,
    },
    {
      title: t("issueDate"),
      dataIndex: "issueDate",
      key: "issueDate",
    },
    {
      title: t("paymentStatus"),
      dataIndex: ["paymentDetails", "paymentStatus"],
      key: "paymentStatus",
      render: (status: string) => (
        <Tag color="purple">{status == "SENT" ? t("paymentStatusSent") : status || "-"}</Tag>
      ),
    },
    {
      title: t("details"),
      dataIndex: "detail",
      key: "detail",
      render: (_: any, record: any) => (
        <Button
          type="primary"
          style={{
            backgroundColor: "var(--middle-dark-blue)",
            borderColor: "var(--middle-dark-blue)",
          }}
          onClick={() => detailClick(record)}
        >
          {t("seeDetails")}
        </Button>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <DatePicker
          showTime
          placeholder={t("startDate")}
          value={startDate}
          onChange={(date: Dayjs | null) => setStartDate(date)}
          locale={i18n.language === "tr" ? trTR.DatePicker : enUS.DatePicker}
        />
        <DatePicker
          showTime
          placeholder={t("endDate")}
          value={endDate}
          onChange={(date: Dayjs | null) => setEndDate(date)}
          locale={i18n.language === "tr" ? trTR.DatePicker : enUS.DatePicker}
        />
        <Button type="primary" onClick={() => fetchInvoices(0, pagination.pageSize)} style={{backgroundColor:"var(--middle-dark-blue)"}}>
          {t("filter")}
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={invoices}
        loading={loading}
        scroll={{ x: 1200 }}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          pageSizeOptions: ["1", "2", "3", "5", "10"],
          onChange: (page, pageSize) => {
            setPagination({ ...pagination, current: page, pageSize });
            fetchInvoices(page - 1, pageSize);
          },
        }}
        onRow={(record) => {
          return {
            onClick: () => detailClick(record),
          };
        }}
      />
    </>
  );
};

export default InvoiceTable;

