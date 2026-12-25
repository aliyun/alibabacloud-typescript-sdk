// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGatewayRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the gateway, such as its purpose.
   * 
   * @example
   * DG_Test
   */
  gatewayDesc?: string;
  /**
   * @remarks
   * The name of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * DG
   */
  gatewayName?: string;
  /**
   * @remarks
   * The region where the new gateway is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayDesc: 'GatewayDesc',
      gatewayName: 'GatewayName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayDesc: 'string',
      gatewayName: 'string',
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

