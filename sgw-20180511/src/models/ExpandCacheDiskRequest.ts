// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExpandCacheDiskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The internal device name of the cache disk. You can call the DescribeGatewayCaches operation to query the internal device name of the cache disk.
   * 
   * This parameter is required.
   * 
   * @example
   * /dev/vdb
   */
  localFilePath?: string;
  /**
   * @remarks
   * The capacity of the cache disk after it is scaled out. Unit: GB. The following requirements must be met:
   * 
   * - The capacity of the cache disk after it is scaled out cannot be smaller than the original capacity. You cannot scale in a cache disk.
   * - The maximum capacity of a cache disk for a Basic gateway is 4 TB. The maximum capacity of a cache disk for a Medium gateway is 8 TB. The maximum capacity of a cache disk for an Enhanced or Performance gateway is 32 TB.
   * - The minimum capacity of a cache disk for a file gateway is 40 GB. The minimum capacity of a cache disk for an iSCSI gateway is 20 GB.
   * 
   * This parameter is required.
   * 
   * @example
   * 101
   */
  newSizeInGB?: number;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      localFilePath: 'LocalFilePath',
      newSizeInGB: 'NewSizeInGB',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      localFilePath: 'string',
      newSizeInGB: 'number',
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

