// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGatewayRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0001xv7je3580031****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The detailed reason for deleting the gateway.
   * 
   * @example
   * Gateway testing completed, no longer needed
   */
  reasonDetail?: string;
  /**
   * @remarks
   * The reason for deleting the gateway. Valid values:
   * - REASON1: The gateway costs are too high.
   * - REASON2: The gateway was used for testing and is no longer needed.
   * - REASON3: The features or performance of the gateway do not meet business requirements.
   * - REASON4: You want to request new features for the gateway.
   * 
   * @example
   * REASON2
   */
  reasonType?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      reasonDetail: 'ReasonDetail',
      reasonType: 'ReasonType',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      reasonDetail: 'string',
      reasonType: 'string',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

