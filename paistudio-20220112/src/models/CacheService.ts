// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CacheInfo } from "./CacheInfo";
import { UserVpc } from "./UserVpc";


export class CacheServiceSettings extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the distributed metadata cache is enabled. Default value: false.
   */
  supportMetadataCache?: boolean;
  static names(): { [key: string]: string } {
    return {
      supportMetadataCache: 'SupportMetadataCache',
    };
  }

  static types(): { [key: string]: any } {
    return {
      supportMetadataCache: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CacheService extends $dara.Model {
  /**
   * @remarks
   * The list of cache information for data sources connected to the cache service. Each element corresponds to a data source and its access port.
   */
  cacheInfos?: CacheInfo[];
  /**
   * @remarks
   * The ID of the cache service, which uniquely identifies the cache service.
   * 
   * @example
   * cachea1b2c3d4e5f
   */
  cacheServiceId?: string;
  /**
   * @remarks
   * The ID of the cluster where the cache service is deployed.
   * 
   * @example
   * c1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6
   */
  clusterId?: string;
  /**
   * @remarks
   * The ID of the resource quota that created the cache service.
   * 
   * @example
   * quota1a2b3c4d5e6
   */
  createdBy?: string;
  /**
   * @remarks
   * The creation time of the cache service, in UTC and ISO 8601 format.
   * 
   * @example
   * 2026-08-10T03:17:31Z
   */
  gmtCreated?: string;
  /**
   * @remarks
   * Indicates whether the service discovery of the cache service is in shard mode.
   */
  isSharded?: boolean;
  /**
   * @remarks
   * The type of RDMA network interface controller (NIC) used by the cache service. This parameter is returned only when SupportRDMA is true. Valid values: eic for EIC NIC, and mlx for Mellanox NIC. If RDMA is disabled, this parameter is empty.
   * 
   * @example
   * eic
   */
  networkType?: string;
  /**
   * @remarks
   * The ID of the resource quota to which the cache service belongs.
   * 
   * @example
   * quota1a2b3c4d5e6
   */
  quotaId?: string;
  /**
   * @remarks
   * The cache service configuration.
   */
  settings?: CacheServiceSettings;
  /**
   * @remarks
   * The current status of the cache service.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the cache service supports access over an RDMA network.
   * 
   * @example
   * true
   */
  supportRDMA?: boolean;
  /**
   * @remarks
   * The list of client quota IDs that are allowed to access the cache service.
   */
  supportedClientQuotaIds?: string[];
  /**
   * @remarks
   * The ID of the tenant to which the cache service belongs, which is the Alibaba Cloud account ID.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The ID of the user who created the cache service.
   * 
   * @example
   * 123456789012345678
   */
  userId?: string;
  /**
   * @remarks
   * The user VPC network information where the cache service is deployed, including configurations such as the VPC, vSwitch, and security group.
   */
  userVpc?: UserVpc;
  static names(): { [key: string]: string } {
    return {
      cacheInfos: 'CacheInfos',
      cacheServiceId: 'CacheServiceId',
      clusterId: 'ClusterId',
      createdBy: 'CreatedBy',
      gmtCreated: 'GmtCreated',
      isSharded: 'IsSharded',
      networkType: 'NetworkType',
      quotaId: 'QuotaId',
      settings: 'Settings',
      status: 'Status',
      supportRDMA: 'SupportRDMA',
      supportedClientQuotaIds: 'SupportedClientQuotaIds',
      tenantId: 'TenantId',
      userId: 'UserId',
      userVpc: 'UserVpc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheInfos: { 'type': 'array', 'itemType': CacheInfo },
      cacheServiceId: 'string',
      clusterId: 'string',
      createdBy: 'string',
      gmtCreated: 'string',
      isSharded: 'boolean',
      networkType: 'string',
      quotaId: 'string',
      settings: CacheServiceSettings,
      status: 'string',
      supportRDMA: 'boolean',
      supportedClientQuotaIds: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
      userId: 'string',
      userVpc: UserVpc,
    };
  }

  validate() {
    if(Array.isArray(this.cacheInfos)) {
      $dara.Model.validateArray(this.cacheInfos);
    }
    if(this.settings && typeof (this.settings as any).validate === 'function') {
      (this.settings as any).validate();
    }
    if(Array.isArray(this.supportedClientQuotaIds)) {
      $dara.Model.validateArray(this.supportedClientQuotaIds);
    }
    if(this.userVpc && typeof (this.userVpc as any).validate === 'function') {
      (this.userVpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

