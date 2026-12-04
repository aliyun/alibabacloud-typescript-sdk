// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetExistUserResourceRegionRequest extends $dara.Model {
  /**
   * @remarks
   * Filters by billing method. Valid values: payasyougo for pay-as-you-go, and subscription for subscription.
   * 
   * @example
   * payasyougo
   */
  billingMethod?: string;
  /**
   * @remarks
   * The region ID used to filter user resources.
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

