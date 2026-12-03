// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCloudAssetCriteriaRequestCloudAssetTypes extends $dara.Model {
  /**
   * @remarks
   * The subtype of the cloud service. The asset type and subtype. Valid values:
   * 
   * - **0**: cloud server ECS 
   *     *  **1**: Disk (storage)
   *     *  **2**: Security group
   *     *  **100**: Instance
   * - **1**: Server Load Balancer
   *     *  **0**: Server Load Balancer
   *     *  **1**: Application Load Balancer
   * - **3**: ApsaraDB RDS
   *     *  **0**: Instance
   * - **4**: ApsaraDB for MongoDB
   *     *  **0**: Instance
   * - **5**: Tair (Redis® OSS-Compatible)
   *     *  **0**: Instance
   * - **6**: Container Registry
   *     *  **1**: Enterprise Edition
   *     *  **2**: Personal Edition
   * - **8**: Container Service for Kubernetes (ACK)
   *     *  **0**: Cluster
   * - **9**: Virtual Private Cloud (VPC)
   *     *  **0**: NAT gateway
   *     *  **1**: EIP
   *     *  **2**: VPN
   *     *  **3**: Flow log
   * - **11**: ActionTrail
   *     *  **0**: Trail
   * - **12**: Alibaba Cloud CDN
   *     *  **0**: Instance
   * - **13**: Certificate Management Service
   *     *  **0**: Certificate
   * - **14**: Apsara DevOps
   *     *  **0**: Organization
   * - **16**: Anti-DDoS
   *     *  **0**: Instance
   * - **17**: Web Application Firewall (WAF)
   *     *  **0**: Domain name
   * - **18**: Object Storage Service (OSS)
   *     *  **0**: Bucket
   * - **19**: PolarDB
   *     *  **0**: Cluster
   * - **20**: ApsaraDB for PostgreSQL
   *     *  **0**: Instance
   * - **21**: Microservices Engine
   *     *  **0**: Cluster
   * - **22**: File Storage NAS
   *     *  **0**: File system
   * - **23**: Data Security Center (DSC)
   *     *  **0**: Instance
   * - **24**: Elastic IP Address (EIP)
   *     *  **0**: Anycast EIP
   * - **25**: Identity as a Service (IDaaS) EIAM
   *     *  **0**: Instance
   * - **26**: PolarDB-X
   *     *  **0**: Instance
   * - **27**: Elasticsearch
   *     *  **0**: Instance
   * 
   * @example
   * 2
   */
  assetSubType?: number;
  /**
   * @remarks
   * The type of the asset. Valid values:
   * 
   * - **0**: cloud server ECS
   * - **1**: Server Load Balancer
   * - **3**: ApsaraDB RDS
   * - **4**: ApsaraDB for MongoDB
   * - **5**: Tair (Redis® OSS-Compatible)
   * - **6**: Container Registry
   * - **8**: Container Service for Kubernetes (ACK)
   * - **9**: Virtual Private Cloud (VPC)
   * - **11**: ActionTrail
   * - **12**: Alibaba Cloud CDN
   * - **13**: Certificate Management Service
   * - **14**: Apsara DevOps
   * - **16**: Anti-DDoS
   * - **17**: Web Application Firewall (WAF)
   * - **18**: Object Storage Service (OSS)
   * - **19**: PolarDB
   * - **20**: ApsaraDB for PostgreSQL
   * - **21**: Microservices Engine
   * - **22**: File Storage NAS
   * - **23**: Data Security Center (DSC)
   * - **24**: Elastic IP Address (EIP)
   * - **25**: Identity as a Service (IDaaS) EIAM
   * - **26**: PolarDB-X
   * - **27**: Elasticsearch
   * 
   * @example
   * 9
   */
  assetType?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAssetCriteriaRequest extends $dara.Model {
  /**
   * @remarks
   * The list of asset type information for cloud assets.
   */
  cloudAssetTypes?: GetCloudAssetCriteriaRequestCloudAssetTypes[];
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The fuzzy match value entered when querying cloud assets.
   * 
   * @example
   * testwww
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAssetTypes: 'CloudAssetTypes',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAssetTypes: { 'type': 'array', 'itemType': GetCloudAssetCriteriaRequestCloudAssetTypes },
      resourceDirectoryAccountId: 'number',
      value: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.cloudAssetTypes)) {
      $dara.Model.validateArray(this.cloudAssetTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

