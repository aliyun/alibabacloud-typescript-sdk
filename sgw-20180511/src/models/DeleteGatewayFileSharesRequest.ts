// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGatewayFileSharesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to force delete the file share. Valid values:
   * 
   * - true: Force deletes the file share even if data synchronization is incomplete. Use this option with caution.
   * 
   * - false (default): Does not delete the file share if data synchronization is incomplete.
   * 
   * @example
   * false
   */
  force?: boolean;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbv****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the file share. You can call the DescribeGatewayFileShares operation to query the IDs of file shares.
   * 
   * This parameter is required.
   * 
   * @example
   * NFSalex***
   */
  indexId?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      force: 'Force',
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      force: 'boolean',
      gatewayId: 'string',
      indexId: 'string',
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

