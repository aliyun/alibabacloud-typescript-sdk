// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayFileStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the file.
   * 
   * This parameter is required.
   * 
   * @example
   * sub/cptestfile****
   */
  filePath?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0004wacp5e4ll1542****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the file share. You can call the DescribeGatewayFileShares operation to obtain the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * NFSalex-gx-nfs-1201****
   */
  indexId?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      filePath: 'FilePath',
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filePath: 'string',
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

