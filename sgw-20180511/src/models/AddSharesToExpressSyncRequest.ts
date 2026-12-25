// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSharesToExpressSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the express synchronization group.
   * 
   * This parameter is required.
   * 
   * @example
   * sync-0001xv7je357xn8tr***
   */
  expressSyncId?: string;
  /**
   * @remarks
   * The names of the gateway shares. You can add multiple shares. The value is in JSON format. Example: {"GatewayId1":"Share1,Share2","GatewayId2":"Share1,Share2"}.
   * 
   * This parameter is required.
   * 
   * @example
   * {"gw-000gwgp0j3jp8cb3t***":"share1,share2","gw-0001b2otnkdzte62j***":"weekly"}
   */
  gatewayShares?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      expressSyncId: 'ExpressSyncId',
      gatewayShares: 'GatewayShares',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expressSyncId: 'string',
      gatewayShares: 'string',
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

