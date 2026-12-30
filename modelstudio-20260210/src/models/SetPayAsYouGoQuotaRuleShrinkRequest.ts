// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetPayAsYouGoQuotaRuleShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The budget object type. Valid values:
   * 
   * - uid
   * 
   * - workSpaceId
   * 
   * - apiKeyId
   * 
   * This parameter is required.
   * 
   * @example
   * workSpaceId
   */
  accSubObjType?: string;
  /**
   * @remarks
   * The list of budget objects.
   * 
   * - If accSubObjType is set to uid, specify the UID of the Alibaba Cloud account that initiates the request.
   * 
   * - If accSubObjType is set to workSpaceId, specify the workspace ID.
   * 
   * - If accSubObjType is set to apiKeyId, specify the API key ID.
   * 
   * @example
   * ["ws-123abc"]
   */
  accSubObjValuesShrink?: string;
  /**
   * @remarks
   * The status of the alert rule. Valid values:
   * 
   * - active: Valid.
   * 
   * - disabled: Disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * active
   */
  alertStatus?: string;
  /**
   * @remarks
   * The budget alert threshold. Specify a percentage value. For example, to set the alert threshold to 80%, enter 80.
   * 
   * This parameter is required.
   * 
   * @example
   * 80
   */
  alertThresholdAmount?: number;
  /**
   * @remarks
   * Specifies whether to immediately stop services when the budget is reached. Valid values:
   * 
   * - active: Enabled.
   * 
   * - disabled: Disabled.
   * >Notice: If AlertStatus is set to disabled, the server forcibly sets this parameter to disabled. If alerting is disabled, the start and stop feature is also disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The upper limit threshold of the budget. Unit: CNY or USD, depending on the currency of the customer.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000
   */
  thresholdAmount?: number;
  static names(): { [key: string]: string } {
    return {
      accSubObjType: 'accSubObjType',
      accSubObjValuesShrink: 'accSubObjValues',
      alertStatus: 'alertStatus',
      alertThresholdAmount: 'alertThresholdAmount',
      status: 'status',
      thresholdAmount: 'thresholdAmount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accSubObjType: 'string',
      accSubObjValuesShrink: 'string',
      alertStatus: 'string',
      alertThresholdAmount: 'number',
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

