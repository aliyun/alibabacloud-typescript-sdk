// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * The asset type for synchronization. Default value: **ecs**. Valid values:
   * - **cloud_product**: Cloud service
   * - **ecs**: Server
   * - **container_image**: Container image
   * - **cloud_k8s**: Multi-cloud Kubernetes clusters and nodes. If you specify this value, you must also specify Vendor and ClientToken. The API only accepts asynchronous tasks. You can call the GetCloudK8sSyncTask operation to query the result.
   * 
   * @example
   * cloud_product
   */
  assetType?: string;
  /**
   * @remarks
   * The IDs of the authorization records. You can specify up to 1,000 IDs. This parameter is only used when AssetType is set to cloud_k8s. If you do not specify this parameter or specify an empty array, all available authorizations for the specified cloud provider under the current tenant are selected.
   */
  authIds?: number[];
  /**
   * @remarks
   * The idempotency key that is 1 to 128 characters in length. This parameter is required when AssetType is set to cloud_k8s. For other asset types, this parameter is optional and validated by the backend based on specific conditions.
   * 
   * @example
   * cloud-k8s-sync-example-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The subtype of the cloud service.
   * 
   * > For more information about valid values, see the following list.
   * 
   * @example
   * 0
   */
  cloudAssetSubType?: number;
  /**
   * @remarks
   * The type of the cloud service. Valid values:
   * 
   * - **0**: Elastic Compute Service (ECS) server
   * - **1**: Server Load Balancer (SLB)
   * - **3**: ApsaraDB RDS
   * - **4**: ApsaraDB for MongoDB
   * - **5**: Tair (Redis® OSS-Compatible)
   * - **6**: Container Registry
   * - **8**: Container Service for Kubernetes (ACK)
   * - **9**: Virtual Private Cloud (VPC)
   * - **11**: ActionTrail
   * - **12**: Content Delivery Network (CDN)
   * - **13**: SSL Certificates Service
   * - **14**: Apsara DevOps
   * - **15**: Resource Access Management (RAM)
   * - **16**: Anti-DDoS
   * - **17**: Web Application Firewall (WAF)
   * - **18**: Object Storage Service (OSS)
   * - **19**: PolarDB
   * - **20**: ApsaraDB RDS for PostgreSQL
   * - **21**: Microservices Engine (MSE)
   * - **22**: Apsara File Storage NAS
   * - **23**: Data Security Center (DSC)
   * - **24**: Elastic IP Address (EIP)
   * 
   * @example
   * 0
   */
  cloudAssetType?: number;
  /**
   * @remarks
   * The locators of the cloud provider clusters. You can specify up to 1,000 locators. This parameter is only used when AssetType is set to cloud_k8s. If you do not specify this parameter or specify an empty array, it indicates full coverage of the region.
   */
  clusterIds?: string[];
  /**
   * @remarks
   * The ID of the Alibaba Cloud account that is one of the resource directory member accounts.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The regions of the cloud provider. You can specify up to 1,000 regions. This parameter is only used when AssetType is set to cloud_k8s. If you do not specify this parameter or specify an empty array, the regions are expanded by using the region API.
   */
  scopeIds?: string[];
  /**
   * @remarks
   * The cloud provider of the server. Valid values:
   * 
   * - **0**: Alibaba Cloud assets
   * - **1**: Assets outside Alibaba Cloud
   * - **2**: IDC assets
   * - **3**, **4**, **5**, and **7**: Assets on other cloud platforms
   * - **8**: Simple Application Server assets
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetType: 'AssetType',
      authIds: 'AuthIds',
      clientToken: 'ClientToken',
      cloudAssetSubType: 'CloudAssetSubType',
      cloudAssetType: 'CloudAssetType',
      clusterIds: 'ClusterIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scopeIds: 'ScopeIds',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetType: 'string',
      authIds: { 'type': 'array', 'itemType': 'number' },
      clientToken: 'string',
      cloudAssetSubType: 'number',
      cloudAssetType: 'number',
      clusterIds: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      scopeIds: { 'type': 'array', 'itemType': 'string' },
      vendor: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.authIds)) {
      $dara.Model.validateArray(this.authIds);
    }
    if(Array.isArray(this.clusterIds)) {
      $dara.Model.validateArray(this.clusterIds);
    }
    if(Array.isArray(this.scopeIds)) {
      $dara.Model.validateArray(this.scopeIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

