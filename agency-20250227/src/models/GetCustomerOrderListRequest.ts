// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerOrderListRequest extends $dara.Model {
  /**
   * @remarks
   * The customer account.
   * 
   * @example
   * test_123
   */
  customerAccount?: string;
  /**
   * @remarks
   * The UID of the customer.
   * 
   * @example
   * 123456
   */
  customerUid?: number;
  /**
   * @remarks
   * The start timestamp for order creation. The time range cannot exceed 6 months. The order creation time range and the order payment time range cannot be empty at the same time.
   * 
   * @example
   * 1727789348000
   */
  orderCreateAfter?: number;
  /**
   * @remarks
   * The end timestamp for order creation. The time range cannot exceed 6 months. The order creation time range and the order payment time range cannot be empty at the same time.
   * 
   * @example
   * 1741008566000
   */
  orderCreateBefore?: number;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 13595216
   */
  orderId?: number;
  /**
   * @remarks
   * The start timestamp for order payment. The time range cannot exceed 6 months. The order creation time range and the order payment time range cannot be empty at the same time.
   * 
   * @example
   * 1727789348000
   */
  orderPayAfter?: number;
  /**
   * @remarks
   * The end timestamp for order payment. The time range cannot exceed 6 months. The order creation time range and the order payment time range cannot be empty at the same time.
   * 
   * @example
   * 1741008566000
   */
  orderPayBefore?: number;
  /**
   * @remarks
   * The order status. Valid values:
   * - 1: Unpaid.
   * - 2: Canceled.
   * - 3: Paid.
   * 
   * @example
   * 3
   */
  orderStatus?: number;
  /**
   * @remarks
   * The list of order types.
   */
  orderTypeList?: string[];
  /**
   * @remarks
   * The page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The page size.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The minimum actual payment amount.
   * 
   * @example
   * 1
   */
  payAmountAfter?: number;
  /**
   * @remarks
   * The maximum actual payment amount.
   * 
   * @example
   * 1000
   */
  payAmountBefore?: number;
  /**
   * @remarks
   * The payment method. Valid values:
   * - 1: Self-paid.
   * - 2: Paid on behalf.
   * 
   * @example
   * 1
   */
  payType?: number;
  /**
   * @remarks
   * The product code.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  /**
   * @remarks
   * The product name.
   * 
   * @example
   * Elastic Compute
   */
  productName?: string;
  /**
   * @remarks
   * The opportunity ID.
   * 
   * @example
   * 202502002231
   */
  projectId?: number;
  /**
   * @remarks
   * The RAM account of the customer manager.
   * 
   * @example
   * 1234532
   */
  ramAccountForCustomerManager?: string;
  /**
   * @remarks
   * The transaction mode.
   * 
   * @example
   * 1
   */
  rebateType?: number;
  static names(): { [key: string]: string } {
    return {
      customerAccount: 'CustomerAccount',
      customerUid: 'CustomerUid',
      orderCreateAfter: 'OrderCreateAfter',
      orderCreateBefore: 'OrderCreateBefore',
      orderId: 'OrderId',
      orderPayAfter: 'OrderPayAfter',
      orderPayBefore: 'OrderPayBefore',
      orderStatus: 'OrderStatus',
      orderTypeList: 'OrderTypeList',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      payAmountAfter: 'PayAmountAfter',
      payAmountBefore: 'PayAmountBefore',
      payType: 'PayType',
      productCode: 'ProductCode',
      productName: 'ProductName',
      projectId: 'ProjectId',
      ramAccountForCustomerManager: 'RamAccountForCustomerManager',
      rebateType: 'RebateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerAccount: 'string',
      customerUid: 'number',
      orderCreateAfter: 'number',
      orderCreateBefore: 'number',
      orderId: 'number',
      orderPayAfter: 'number',
      orderPayBefore: 'number',
      orderStatus: 'number',
      orderTypeList: { 'type': 'array', 'itemType': 'string' },
      pageNo: 'number',
      pageSize: 'number',
      payAmountAfter: 'number',
      payAmountBefore: 'number',
      payType: 'number',
      productCode: 'string',
      productName: 'string',
      projectId: 'number',
      ramAccountForCustomerManager: 'string',
      rebateType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.orderTypeList)) {
      $dara.Model.validateArray(this.orderTypeList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

