// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGatewayLoggingRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfw****
   */
  gatewayId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The Simple Log Service (SLS) Logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * logs****
   */
  slsLogstore?: string;
  /**
   * @remarks
   * The Simple Log Service (SLS) project.
   * 
   * This parameter is required.
   * 
   * @example
   * alex****
   */
  slsProject?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      securityToken: 'SecurityToken',
      slsLogstore: 'SlsLogstore',
      slsProject: 'SlsProject',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      securityToken: 'string',
      slsLogstore: 'string',
      slsProject: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

