// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGatewayCacheDiskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cache disk. You can obtain the ID by calling the DescribeGatewayCaches operation.
   * 
   * This parameter is required.
   * 
   * @example
   * d-bp1dcnq8zldree6ok***
   */
  cacheId?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0001xv7je3580031y***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The internal device name of the cache disk. You can obtain the name by calling the DescribeGatewayCaches operation.
   * 
   * This parameter is required.
   * 
   * @example
   * /dev/vdb
   */
  localFilePath?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      cacheId: 'CacheId',
      gatewayId: 'GatewayId',
      localFilePath: 'LocalFilePath',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheId: 'string',
      gatewayId: 'string',
      localFilePath: 'string',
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

