// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestartFileSharesRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq***
   */
  gatewayId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The type of file sharing. Valid values:
   * 
   * - SMB
   * 
   * - NFS
   * 
   * This parameter is required.
   * 
   * @example
   * NFS
   */
  shareProtocol?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      securityToken: 'SecurityToken',
      shareProtocol: 'ShareProtocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      securityToken: 'string',
      shareProtocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

