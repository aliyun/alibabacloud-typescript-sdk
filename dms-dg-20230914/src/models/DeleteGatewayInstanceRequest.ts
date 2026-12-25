// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGatewayInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway node ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-node-QeH6VfT8GRnPrYWX****
   */
  gatewayInstanceId?: string;
  /**
   * @remarks
   * The region where the gateway is located.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      gatewayInstanceId: 'GatewayInstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      gatewayInstanceId: 'string',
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

