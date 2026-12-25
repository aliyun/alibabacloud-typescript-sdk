// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyGatewayFileShareWatermarkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0001xv7je3580031****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the file share. You can obtain the ID by calling the DescribeGatewayFileShares operation.
   * 
   * This parameter is required.
   * 
   * @example
   * NFSalex****
   */
  indexId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The watermark. The value must be within the following range:
   * 
   * - Minimum value: 40.
   * - Maximum value: 90.
   * 
   * This parameter is required.
   * 
   * @example
   * 40
   */
  watermark?: number;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      securityToken: 'SecurityToken',
      watermark: 'Watermark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      indexId: 'string',
      securityToken: 'string',
      watermark: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

