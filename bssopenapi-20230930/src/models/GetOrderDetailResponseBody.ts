// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfigBillModulePropertiesBillModuleProperties extends $dara.Model {
  attrApiCode?: string;
  moduleApiCode?: string;
  value?: string;
  static names(): { [key: string]: string } {
    return {
      attrApiCode: 'AttrApiCode',
      moduleApiCode: 'ModuleApiCode',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attrApiCode: 'string',
      moduleApiCode: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfigBillModuleProperties extends $dara.Model {
  billModuleProperties?: GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfigBillModulePropertiesBillModuleProperties[];
  static names(): { [key: string]: string } {
    return {
      billModuleProperties: 'billModuleProperties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billModuleProperties: { 'type': 'array', 'itemType': GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfigBillModulePropertiesBillModuleProperties },
    };
  }

  validate() {
    if(Array.isArray(this.billModuleProperties)) {
      $dara.Model.validateArray(this.billModuleProperties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfig extends $dara.Model {
  apiCode?: string;
  billModuleProperties?: GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfigBillModuleProperties;
  code?: string;
  name?: string;
  static names(): { [key: string]: string } {
    return {
      apiCode: 'ApiCode',
      billModuleProperties: 'BillModuleProperties',
      code: 'Code',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiCode: 'string',
      billModuleProperties: GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfigBillModuleProperties,
      code: 'string',
      name: 'string',
    };
  }

  validate() {
    if(this.billModuleProperties && typeof (this.billModuleProperties as any).validate === 'function') {
      (this.billModuleProperties as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfig extends $dara.Model {
  billModuleConfig?: GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfig[];
  static names(): { [key: string]: string } {
    return {
      billModuleConfig: 'billModuleConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billModuleConfig: { 'type': 'array', 'itemType': GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfigBillModuleConfig },
    };
  }

  validate() {
    if(Array.isArray(this.billModuleConfig)) {
      $dara.Model.validateArray(this.billModuleConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfigModulePropertiesModuleProperties extends $dara.Model {
  code?: string;
  name?: string;
  value?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfigModuleProperties extends $dara.Model {
  moduleProperties?: GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfigModulePropertiesModuleProperties[];
  static names(): { [key: string]: string } {
    return {
      moduleProperties: 'moduleProperties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      moduleProperties: { 'type': 'array', 'itemType': GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfigModulePropertiesModuleProperties },
    };
  }

  validate() {
    if(Array.isArray(this.moduleProperties)) {
      $dara.Model.validateArray(this.moduleProperties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfig extends $dara.Model {
  code?: string;
  moduleProperties?: GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfigModuleProperties;
  name?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      moduleProperties: 'ModuleProperties',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      moduleProperties: GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfigModuleProperties,
      name: 'string',
    };
  }

  validate() {
    if(this.moduleProperties && typeof (this.moduleProperties as any).validate === 'function') {
      (this.moduleProperties as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfig extends $dara.Model {
  originalModuleConfig?: GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfig[];
  static names(): { [key: string]: string } {
    return {
      originalModuleConfig: 'originalModuleConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originalModuleConfig: { 'type': 'array', 'itemType': GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfigOriginalModuleConfig },
    };
  }

  validate() {
    if(Array.isArray(this.originalModuleConfig)) {
      $dara.Model.validateArray(this.originalModuleConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderListOrder extends $dara.Model {
  afterTaxAmount?: string;
  billModuleConfig?: GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfig;
  commodityCode?: string;
  config?: string;
  createTime?: string;
  currency?: string;
  /**
   * @example
   * 7.42372
   */
  exchangeRate?: string;
  extendInfos?: { [key: string]: string };
  instanceIds?: string;
  operator?: string;
  orderId?: string;
  orderSubType?: string;
  orderType?: string;
  originalConfig?: string;
  originalModuleConfig?: GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfig;
  paymentCurrency?: string;
  paymentStatus?: string;
  paymentTime?: string;
  pretaxAmount?: string;
  pretaxAmountLocal?: string;
  pretaxGrossAmount?: string;
  productCode?: string;
  productType?: string;
  quantity?: string;
  region?: string;
  relatedOrderId?: string;
  /**
   * @example
   * HKD
   */
  settleCurrency?: string;
  /**
   * @example
   * 104.45
   */
  settleTaxFee?: string;
  /**
   * @example
   * 8.56
   */
  settleTotalPayFee?: string;
  subOrderId?: string;
  subscriptionType?: string;
  tax?: string;
  usageEndTime?: string;
  usageStartTime?: string;
  static names(): { [key: string]: string } {
    return {
      afterTaxAmount: 'AfterTaxAmount',
      billModuleConfig: 'BillModuleConfig',
      commodityCode: 'CommodityCode',
      config: 'Config',
      createTime: 'CreateTime',
      currency: 'Currency',
      exchangeRate: 'ExchangeRate',
      extendInfos: 'ExtendInfos',
      instanceIds: 'InstanceIds',
      operator: 'Operator',
      orderId: 'OrderId',
      orderSubType: 'OrderSubType',
      orderType: 'OrderType',
      originalConfig: 'OriginalConfig',
      originalModuleConfig: 'OriginalModuleConfig',
      paymentCurrency: 'PaymentCurrency',
      paymentStatus: 'PaymentStatus',
      paymentTime: 'PaymentTime',
      pretaxAmount: 'PretaxAmount',
      pretaxAmountLocal: 'PretaxAmountLocal',
      pretaxGrossAmount: 'PretaxGrossAmount',
      productCode: 'ProductCode',
      productType: 'ProductType',
      quantity: 'Quantity',
      region: 'Region',
      relatedOrderId: 'RelatedOrderId',
      settleCurrency: 'SettleCurrency',
      settleTaxFee: 'SettleTaxFee',
      settleTotalPayFee: 'SettleTotalPayFee',
      subOrderId: 'SubOrderId',
      subscriptionType: 'SubscriptionType',
      tax: 'Tax',
      usageEndTime: 'UsageEndTime',
      usageStartTime: 'UsageStartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterTaxAmount: 'string',
      billModuleConfig: GetOrderDetailResponseBodyDataOrderListOrderBillModuleConfig,
      commodityCode: 'string',
      config: 'string',
      createTime: 'string',
      currency: 'string',
      exchangeRate: 'string',
      extendInfos: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      instanceIds: 'string',
      operator: 'string',
      orderId: 'string',
      orderSubType: 'string',
      orderType: 'string',
      originalConfig: 'string',
      originalModuleConfig: GetOrderDetailResponseBodyDataOrderListOrderOriginalModuleConfig,
      paymentCurrency: 'string',
      paymentStatus: 'string',
      paymentTime: 'string',
      pretaxAmount: 'string',
      pretaxAmountLocal: 'string',
      pretaxGrossAmount: 'string',
      productCode: 'string',
      productType: 'string',
      quantity: 'string',
      region: 'string',
      relatedOrderId: 'string',
      settleCurrency: 'string',
      settleTaxFee: 'string',
      settleTotalPayFee: 'string',
      subOrderId: 'string',
      subscriptionType: 'string',
      tax: 'string',
      usageEndTime: 'string',
      usageStartTime: 'string',
    };
  }

  validate() {
    if(this.billModuleConfig && typeof (this.billModuleConfig as any).validate === 'function') {
      (this.billModuleConfig as any).validate();
    }
    if(this.extendInfos) {
      $dara.Model.validateMap(this.extendInfos);
    }
    if(this.originalModuleConfig && typeof (this.originalModuleConfig as any).validate === 'function') {
      (this.originalModuleConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyDataOrderList extends $dara.Model {
  order?: GetOrderDetailResponseBodyDataOrderListOrder[];
  static names(): { [key: string]: string } {
    return {
      order: 'Order',
    };
  }

  static types(): { [key: string]: any } {
    return {
      order: { 'type': 'array', 'itemType': GetOrderDetailResponseBodyDataOrderListOrder },
    };
  }

  validate() {
    if(Array.isArray(this.order)) {
      $dara.Model.validateArray(this.order);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * test
   */
  hostName?: string;
  orderList?: GetOrderDetailResponseBodyDataOrderList;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 400
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      hostName: 'HostName',
      orderList: 'OrderList',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hostName: 'string',
      orderList: GetOrderDetailResponseBodyDataOrderList,
      pageNum: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.orderList && typeof (this.orderList as any).validate === 'function') {
      (this.orderList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrderDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetOrderDetailResponseBodyData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Successful!
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D6E068C3-25BC-455A-85FE-45F0B22ECB1F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetOrderDetailResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

