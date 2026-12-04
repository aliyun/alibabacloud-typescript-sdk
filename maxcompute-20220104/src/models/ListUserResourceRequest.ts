// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The billing method used for filtering. Valid values:
   * - payasyougo: pay-as-you-go
   * - subscription: subscription
   * 
   * @example
   * payasyougo
   */
  billingMethod?: string;
  /**
   * @remarks
   * The ID of the region where the resource resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      billingMethod: 'billingMethod',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingMethod: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

