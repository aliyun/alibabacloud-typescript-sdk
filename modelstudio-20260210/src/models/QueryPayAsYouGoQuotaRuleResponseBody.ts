// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryPayAsYouGoQuotaRuleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The budget object type.
   * 
   * @example
   * workSpaceId
   */
  accSubObjType?: string;
  /**
   * @remarks
   * The budget object.
   * 
   * @example
   * ws-123abc
   */
  accSubObjValue?: string;
  /**
   * @remarks
   * The status of the alert rule.
   * 
   * @example
   * active
   */
  alertStatus?: string;
  /**
   * @remarks
   * The budget alert threshold. The value is a percentage. For example, to trigger an alert when the usage reaches 80%, set this parameter to 80.
   * 
   * @example
   * 80
   */
  alertThresholdAmount?: number;
  /**
   * @remarks
   * The current cumulative amount.
   * 
   * @example
   * 600
   */
  currentAmount?: number;
  /**
   * @remarks
   * Specifies whether to immediately stop the service when the budget limit is reached.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The budget limit threshold. Unit: CNY or USD, depending on the currency of the account.
   * 
   * @example
   * 1000
   */
  thresholdAmount?: number;
  static names(): { [key: string]: string } {
    return {
      accSubObjType: 'accSubObjType',
      accSubObjValue: 'accSubObjValue',
      alertStatus: 'alertStatus',
      alertThresholdAmount: 'alertThresholdAmount',
      currentAmount: 'currentAmount',
      status: 'status',
      thresholdAmount: 'thresholdAmount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accSubObjType: 'string',
      accSubObjValue: 'string',
      alertStatus: 'string',
      alertThresholdAmount: 'number',
      currentAmount: 'number',
      status: 'string',
      thresholdAmount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPayAsYouGoQuotaRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: QueryPayAsYouGoQuotaRuleResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * E4C14AE6-E987-5C2F-9230-9960AB48F4F2
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': QueryPayAsYouGoQuotaRuleResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

