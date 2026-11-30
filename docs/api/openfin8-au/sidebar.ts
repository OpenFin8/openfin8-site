import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "banking",
      items: [
        {
          type: "doc",
          id: "api/openfin8-au/get-accounts",
          label: "`GET /cds-au/v1/banking/accounts`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-balances",
          label: "`GET /cds-au/v1/banking/accounts/balances`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/post-balances",
          label: "`POST /cds-au/v1/banking/accounts/balances`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-direct-debits",
          label: "`GET /cds-au/v1/banking/accounts/direct-debits`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/post-direct-debits",
          label: "`POST /cds-au/v1/banking/accounts/direct-debits`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-payment-plans",
          label: "`GET /cds-au/v1/banking/accounts/payments/plans`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-account-detail",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-balance",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}/balance`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-account-direct-debits",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}/direct-debits`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-account-payment-plans",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}/payments/plans`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-account-scheduled-payments",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}/payments/scheduled`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-transactions",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}/transactions`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-transaction-detail",
          label: "`GET /cds-au/v1/banking/accounts/{accountId}/transactions/{transactionId}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-payees",
          label: "`GET /cds-au/v1/banking/payees`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-payee-detail",
          label: "`GET /cds-au/v1/banking/payees/{payeeId}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-scheduled-payments",
          label: "`GET /cds-au/v1/banking/payments/scheduled`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/post-scheduled-payment",
          label: "`POST /cds-au/v1/banking/payments/scheduled`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-products",
          label: "`GET /cds-au/v1/banking/products`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-product-detail",
          label: "`GET /cds-au/v1/banking/products/{productId}`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "common",
      items: [
        {
          type: "doc",
          id: "api/openfin8-au/get-customer",
          label: "`GET /cds-au/v1/common/customer`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/get-customer-detail",
          label: "`GET /cds-au/v1/common/customer/detail`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "discovery",
      items: [
        {
          type: "doc",
          id: "api/openfin8-au/discovery-outages",
          label: "`GET /cds-au/v1/discovery/outages`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/discovery-status",
          label: "`GET /cds-au/v1/discovery/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "dashboard",
      items: [
        {
          type: "doc",
          id: "api/openfin8-au/dashboard-consents",
          label: "`GET /v1/dashboard/consents`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/dashboard-notices",
          label: "`GET /v1/dashboard/notices`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/openfin8-au/dashboard-revoke",
          label: "`POST /v1/dashboard/revoke`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/openfin8-au/dashboard-ui",
          label: "`GET /v1/dashboard/ui`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "internal",
      items: [
        {
          type: "doc",
          id: "api/openfin8-au/sweep-reauthorisation",
          label: "`POST /v1/internal/sweep/reauthorisation`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
