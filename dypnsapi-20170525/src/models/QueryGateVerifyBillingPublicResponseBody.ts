// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryGateVerifyBillingPublicResponseBodyDataSceneBillingList extends $dara.Model {
  /**
   * @remarks
   * The billable quantity.
   * 
   * @example
   * 74
   */
  add?: string;
  /**
   * @remarks
   * The total billing amount for the solution. Unit: CNY.
   * 
   * @example
   * 1.48
   */
  amount?: string;
  /**
   * @remarks
   * The app name.
   * 
   * @example
   * Alibaba Cloud
   */
  appName?: string;
  /**
   * @remarks
   * The authentication method.
   * 
   * @example
   * Local phone number verification
   */
  itemName?: string;
  /**
   * @remarks
   * The solution code.
   * 
   * @example
   * FC100000038194004
   */
  sceneCode?: string;
  /**
   * @remarks
   * The solution name.
   * 
   * @example
   * Alibaba Cloud Communications
   */
  sceneName?: string;
  /**
   * @remarks
   * The unit price. Unit: CNY.
   * 
   * @example
   * 0.02
   */
  singlePrice?: string;
  static names(): { [key: string]: string } {
    return {
      add: 'Add',
      amount: 'Amount',
      appName: 'AppName',
      itemName: 'ItemName',
      sceneCode: 'SceneCode',
      sceneName: 'SceneName',
      singlePrice: 'SinglePrice',
    };
  }

  static types(): { [key: string]: any } {
    return {
      add: 'string',
      amount: 'string',
      appName: 'string',
      itemName: 'string',
      sceneCode: 'string',
      sceneName: 'string',
      singlePrice: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryGateVerifyBillingPublicResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The total billing amount for the solution. Unit: CNY.
   * 
   * @example
   * 1234
   */
  amountSum?: string;
  /**
   * @remarks
   * The list of billing details.
   */
  sceneBillingList?: QueryGateVerifyBillingPublicResponseBodyDataSceneBillingList[];
  static names(): { [key: string]: string } {
    return {
      amountSum: 'AmountSum',
      sceneBillingList: 'SceneBillingList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amountSum: 'string',
      sceneBillingList: { 'type': 'array', 'itemType': QueryGateVerifyBillingPublicResponseBodyDataSceneBillingList },
    };
  }

  validate() {
    if(Array.isArray(this.sceneBillingList)) {
      $dara.Model.validateArray(this.sceneBillingList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryGateVerifyBillingPublicResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. Valid values:
   * 
   * - OK: The request is successful.
   * 
   * - Other error codes: For more information, see [Server API response codes](https://help.aliyun.com/document_detail/85198.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The billable quantity and amount for each solution code.
   */
  data?: QueryGateVerifyBillingPublicResponseBodyData;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8906582E-6722
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: QueryGateVerifyBillingPublicResponseBodyData,
      message: 'string',
      requestId: 'string',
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

