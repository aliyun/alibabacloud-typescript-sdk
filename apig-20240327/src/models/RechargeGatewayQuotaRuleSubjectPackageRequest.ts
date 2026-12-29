// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RechargeGatewayQuotaRuleSubjectPackageRequest extends $dara.Model {
  /**
   * @remarks
   * The number of credits added to the supplemental package. Use a string representing a positive decimal integer.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  amount?: string;
  /**
   * @remarks
   * The idempotency token that is unique within the tenant. The token is case-sensitive, cannot be empty or contain only whitespace, and can be up to 128 UTF-8 bytes in length. Use a new token for different recharges. Retain the original token and parameters for timeout retries.
   * 
   * This parameter is required.
   * 
   * @example
   * recharge-uuid-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The optional validation value for the recharge target. You can obtain this value by querying the usage details under the quota rule. If this value is provided, the system verifies whether the binding relationship and the associated quota period have changed. If they have changed, the recharge is rejected. If this value is not provided, the system performs the recharge based on the valid binding relationship and the current quota period at the time the request is first accepted. This parameter does not support empty strings or null values.
   * 
   * @example
   * opaque-window-context
   */
  rechargeContext?: string;
  /**
   * @remarks
   * The remark for this recharge. The remark can be up to 100 characters in length.
   * 
   * @example
   * Temporarily increase test quota
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'amount',
      clientToken: 'clientToken',
      rechargeContext: 'rechargeContext',
      remark: 'remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      clientToken: 'string',
      rechargeContext: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

