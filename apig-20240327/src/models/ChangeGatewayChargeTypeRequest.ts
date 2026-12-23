// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeGatewayChargeTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The target billing method. Only PREPAY is supported. The subscription period is fixed at one month and auto-renewal is disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * PREPAY
   */
  chargeType?: string;
  static names(): { [key: string]: string } {
    return {
      chargeType: 'chargeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chargeType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

