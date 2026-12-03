// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCloudAssetDetailRequestCloudAssetInstances extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the cloud asset.
   * 
   * @example
   * sg-wz9hf86vbzbrrde7****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the cloud asset resides.
   * > For the mappings between region IDs and region names, see [Regions and zones](https://help.aliyun.com/document_detail/40654.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAssetDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The subtype of the cloud service.
   * 
   * @example
   * 0
   */
  assetSubType?: number;
  /**
   * @remarks
   * The type of the cloud asset. Valid values:
   * 
   * - **0**: Elastic Compute Service (ECS) server.
   * - **1**: Server Load Balancer (SLB).
   * - **3**: ApsaraDB RDS.
   * - **4**: ApsaraDB for MongoDB.
   * - **5**: Tair (Redis® OSS-Compatible).
   * - **6**: Container Registry.
   * - **8**: Container Service for Kubernetes.
   * - **9**: Virtual Private Cloud (VPC).
   * - **11**: ActionTrail.
   * - **12**: Content Delivery Network (CDN).
   * - **13**: Certificate Management Service.
   * - **14**: Yunxiao.
   * - **15**: Resource Access Management (RAM).
   * - **16**: Anti-DDoS.
   * - **17**: Web Application Firewall (WAF).
   * - **18**: Object Storage Service (OSS).
   * - **19**: PolarDB.
   * - **20**: ApsaraDB RDS for PostgreSQL.
   * - **21**: Microservices Engine.
   * - **22**: Apsara File Storage NAS.
   * - **23**: Data Security Center.
   * - **24**: Elastic IP Address (EIP).
   * - **25**: IDaaS EIAM.
   * - **26**: PolarDB-X.
   * - **27**: Elasticsearch.
   * 
   * @example
   * 14
   */
  assetType?: number;
  /**
   * @remarks
   * The list of detailed asset information.
   */
  cloudAssetInstances?: GetCloudAssetDetailRequestCloudAssetInstances[];
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The vendor of the cloud asset. Valid values:
   * 
   * - **0**: Alibaba Cloud asset.
   * - **1**: Non-Alibaba Cloud asset.
   * - **2**: IDC asset.
   * - **3**, **4**, **5**, and **7**: Other cloud asset.
   * - **8**: Simple Application Server.
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      cloudAssetInstances: 'CloudAssetInstances',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      cloudAssetInstances: { 'type': 'array', 'itemType': GetCloudAssetDetailRequestCloudAssetInstances },
      resourceDirectoryAccountId: 'number',
      vendor: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.cloudAssetInstances)) {
      $dara.Model.validateArray(this.cloudAssetInstances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

