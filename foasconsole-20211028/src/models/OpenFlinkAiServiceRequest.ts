// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenFlinkAiServiceRequest extends $dara.Model {
  /**
   * @remarks
   * The billing method. Valid values:
   * 
   *  * POSTPAID: pay-as-you-go by token.
   * 
   *  * POSTPAID_CREDIT: pay-as-you-go by credit.
   * 
   * @example
   * POSTPAID_CREDIT
   */
  billingMode?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      billingMode: 'BillingMode',
      region: 'Region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingMode: 'string',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

