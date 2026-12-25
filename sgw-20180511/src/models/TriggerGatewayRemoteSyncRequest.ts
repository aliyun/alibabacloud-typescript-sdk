// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TriggerGatewayRemoteSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0004wacp5e4ll1542****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the share.
   * 
   * This parameter is required.
   * 
   * @example
   * NFSshare_12012112****
   */
  indexId?: string;
  /**
   * @remarks
   * The path on which you want to trigger reverse synchronization.
   * 
   * @example
   * /dirchild24120121****
   */
  path?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      path: 'Path',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      indexId: 'string',
      path: 'string',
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

