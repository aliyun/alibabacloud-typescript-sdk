// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGatewayCacheDiskRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the cache disk. Only ESSDs are supported. Set the value to cloud_essd.
   * 
   * @example
   * cloud_essd
   */
  cacheDiskCategory?: string;
  /**
   * @remarks
   * The capacity of the cache disk. Unit: GB. The capacity requirements for the cache disk are as follows:
   * - For a Basic Edition gateway, the cache disk capacity ranges from 40 GB to 4,096 GB.
   * - For a Standard Edition gateway, the cache disk capacity ranges from 40 GB to 8,192 GB.
   * - For an Enhanced Edition or Performance Edition gateway, the cache disk capacity ranges from 40 GB to 32,768 GB.
   * - If CacheDiskCategory is set to cloud_essd and PerformanceLevel is set to PL2, the minimum cache disk capacity is 461 GB.
   * - If CacheDiskCategory is set to cloud_essd and PerformanceLevel is set to PL3, the minimum cache disk capacity is 1,261 GB.
   * 
   * This parameter is required.
   * 
   * @example
   * 100
   */
  cacheDiskSizeInGB?: number;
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
   * The performance level of the ESSD. This parameter is required when CacheDiskCategory is set to cloud_essd. Valid values:
   * - PL1
   * - PL2
   * - PL3
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      cacheDiskCategory: 'CacheDiskCategory',
      cacheDiskSizeInGB: 'CacheDiskSizeInGB',
      gatewayId: 'GatewayId',
      performanceLevel: 'PerformanceLevel',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheDiskCategory: 'string',
      cacheDiskSizeInGB: 'number',
      gatewayId: 'string',
      performanceLevel: 'string',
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

