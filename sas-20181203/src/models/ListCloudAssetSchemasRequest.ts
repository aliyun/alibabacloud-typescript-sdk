// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCloudAssetSchemasRequestCloudAssetTypes extends $dara.Model {
  /**
   * @remarks
   * The subtype of the cloud service asset. Format: Asset type - subtype. Valid values:
   * 
   * - **0**: ECS server 
   *     *  **1**: Cloud disk
   *     *  **2**: Security group
   *     *  **100**: Instance
   * - **1**: load balancing
   *     *  **0**: load balancing
   *     *  **1**: Application Load Balancer (ALB)
   * - **3**: ApsaraDB RDS
   *     *  **0**: Instance
   * - **4**: ApsaraDB for MongoDB
   *     *  **0**: Instance
   * - **5**: ApsaraDB Tair (Redis OSS-Compatible)
   *     *  **0**: Instance
   * - **6**: Container Registry
   *     *  **1**: Enterprise Edition
   *     *  **2**: Personal Edition
   * - **8**: Container Service for Kubernetes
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
   * - **14**: Yunxiao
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
   * - **23**: Data Security Center
   *     *  **0**: Instance
   * - **24**: Elastic IP Address (EIP)
   *     *  **0**: Anycast EIP
   * - **25**: EIAM
   *     *  **0**: Instance
   * - **26**: PolarDB-X
   *     *  **0**: Instance
   * - **27**: Elasticsearch
   *     *  **0**: Instance
   * 
   * @example
   * 0
   */
  assetSubType?: number;
  /**
   * @remarks
   * The asset type. Valid values:
   * 
   * - **0**: ECS server
   * - **1**: load balancing
   * - **3**: ApsaraDB RDS
   * - **4**: ApsaraDB for MongoDB
   * - **5**: ApsaraDB Tair (Redis OSS-Compatible)
   * - **6**: Container Registry
   * - **8**: Container Service for Kubernetes
   * - **9**: Virtual Private Cloud (VPC)
   * - **11**: ActionTrail
   * - **12**: Alibaba Cloud CDN
   * - **13**: Certificate Management Service
   * - **14**: Yunxiao
   * - **16**: Anti-DDoS
   * - **17**: Web Application Firewall (WAF)
   * - **18**: Object Storage Service (OSS)
   * - **19**: PolarDB
   * - **20**: ApsaraDB for PostgreSQL
   * - **21**: Microservices Engine
   * - **22**: File Storage NAS
   * - **23**: Data Security Center
   * - **24**: Elastic IP Address (EIP)
   * - **25**: EIAM
   * - **26**: PolarDB-X
   * - **27**: Elasticsearch
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The server vendor. Valid values:
   * 
   * - **0**: Alibaba Cloud
   * - **1**: Off-cloud asset
   * - **2**: IDC asset
   * - **3**, **4**, **5**, **7**: Other cloud assets
   * - **8**: Lightweight asset
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCloudAssetSchemasRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to filter properties that can be associated with other assets.
   * 
   * @example
   * true
   */
  associatedDataOnly?: boolean;
  /**
   * @remarks
   * The list of asset type information for cloud assets.
   */
  cloudAssetTypes?: ListCloudAssetSchemasRequestCloudAssetTypes[];
  /**
   * @remarks
   * The page number of the current page in paging queries. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of asset data names.
   */
  dataNames?: string[];
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of whitelist rules to display on each page in paging queries. Default value: **10**, which indicates that 10 whitelist rules are displayed on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      associatedDataOnly: 'AssociatedDataOnly',
      cloudAssetTypes: 'CloudAssetTypes',
      currentPage: 'CurrentPage',
      dataNames: 'DataNames',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      associatedDataOnly: 'boolean',
      cloudAssetTypes: { 'type': 'array', 'itemType': ListCloudAssetSchemasRequestCloudAssetTypes },
      currentPage: 'number',
      dataNames: { 'type': 'array', 'itemType': 'string' },
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.cloudAssetTypes)) {
      $dara.Model.validateArray(this.cloudAssetTypes);
    }
    if(Array.isArray(this.dataNames)) {
      $dara.Model.validateArray(this.dataNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

