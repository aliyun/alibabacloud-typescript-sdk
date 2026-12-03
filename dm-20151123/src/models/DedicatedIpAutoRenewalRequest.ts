// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpAutoRenewalRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable auto-renewal.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  autoRenewal?: string;
  /**
   * @remarks
   * The purchased instance IDs. Separate multiple instance IDs with commas.
   * 
   * This parameter is required.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx86271,dmipsg15cdc5517xxxxxx696b25f47xxx86272
   */
  buyResourceIds?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenewal: 'AutoRenewal',
      buyResourceIds: 'BuyResourceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenewal: 'string',
      buyResourceIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

