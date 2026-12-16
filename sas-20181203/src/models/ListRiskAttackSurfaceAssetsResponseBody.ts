// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRiskAttackSurfaceAssetsResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page in a paged query.
   * 
   * @example
   * 0
   */
  count?: number;
  /**
   * @remarks
   * The current page number returned in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries returned per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of risky assets that meet the filter conditions.
   * 
   * @example
   * 0
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListRiskAttackSurfaceAssetsResponseBodyRiskAssetsPathStatistics extends $dara.Model {
  /**
   * @remarks
   * The number of high-risk paths. A path is considered high-risk if its score is not lower than the high-risk threshold. The default threshold is 80 and can be configured on the server.
   * 
   * @example
   * 0
   */
  highCnt?: number;
  /**
   * @remarks
   * The number of low-risk paths. A path is considered low-risk if its score is lower than the medium-risk threshold. The default threshold is 50 and can be configured on the server.
   * 
   * @example
   * 0
   */
  lowCnt?: number;
  /**
   * @remarks
   * The number of medium-risk paths. A path is considered medium-risk if its score is not lower than the medium-risk threshold (default: 50) and lower than the high-risk threshold (default: 80). The thresholds can be configured on the server.
   * 
   * @example
   * 0
   */
  mediumCnt?: number;
  static names(): { [key: string]: string } {
    return {
      highCnt: 'HighCnt',
      lowCnt: 'LowCnt',
      mediumCnt: 'MediumCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      highCnt: 'number',
      lowCnt: 'number',
      mediumCnt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListRiskAttackSurfaceAssetsResponseBodyRiskAssets extends $dara.Model {
  /**
   * @remarks
   * The asset subtype code of the cloud service asset. This parameter is interpreted together with AssetType. Known valid values:
   * - When AssetType is 0 (ECS): **100**.
   * - When AssetType is 1 (Load balancing): **0** indicates CLB, **1** indicates ALB, and **3** indicates NLB.
   * - When AssetType is 9 (VPC): **0** indicates NAT gateway, and **1** indicates EIP.
   * 
   * @example
   * 100
   */
  assetSubType?: number;
  /**
   * @remarks
   * The asset type code of the cloud service asset in the cloud asset platform coding system. This parameter, together with Vendor and AssetSubType, forms a triplet to locate the asset type. Known valid values:
   * - **0**: ECS.
   * - **1**: Load balancing (CLB, ALB, or NLB).
   * - **3**: ApsaraDB RDS.
   * - **4**: ApsaraDB for MongoDB.
   * - **5**: ApsaraDB for Redis.
   * - **9**: VPC (NAT gateway or EIP).
   * - **12**: CDN.
   * - **13**: Certificate.
   * - **17**: WAF.
   * - **18**: OSS.
   * - **30**: API Gateway.
   * - **38**: ECI.
   * - **40**: Function Compute.
   * - **50**: Domain name.
   * - **53**: PAI.
   * - **71**: ApsaraDB for Memcache.
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The ID of the risky asset record. This ID can be used as the value for the id filter key in Criteria.
   * 
   * @example
   * 1024
   */
  id?: number;
  /**
   * @remarks
   * The instance ID of the cloud service asset.
   * 
   * @example
   * i-bp1g6wxdwps7s9dz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name. For ECS assets, the value is the machine name from the basic asset information in Security Center. For non-ECS assets, the value is the instance name from the cloud asset details. If the instance name cannot be obtained, the instance ID is used.
   * 
   * @example
   * abc_centos7.2_005
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the server. This field is returned only for ECS assets. For non-ECS assets, this field is empty.
   * 
   * @example
   * 116.12.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the server. This field is returned only for ECS assets. For non-ECS assets, this field is empty.
   * 
   * @example
   * 192.168.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The number of reachable attack paths that end at this asset. If the value is empty, 0 is returned.
   * 
   * @example
   * 0
   */
  pathCnt?: number;
  /**
   * @remarks
   * The statistics of risk levels for attack paths that end at this asset. The paths are counted in tiers based on path scores and thresholds.
   */
  pathStatistics?: ListRiskAttackSurfaceAssetsResponseBodyRiskAssetsPathStatistics;
  /**
   * @remarks
   * The region ID of the asset.
   * > For the mappings between region IDs and region names, see [Regions and zones](https://help.aliyun.com/document_detail/40654.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of asset risk tags.
   */
  tags?: string[];
  /**
   * @remarks
   * The UUID of the asset. For ECS assets, the value is the UUID of the Security Center agent on the server. For non-ECS assets, the value is the cloud service instance ID.
   * 
   * @example
   * dd803d9e-a337-4add-9c5b-7d503e08****
   */
  uuid?: string;
  /**
   * @remarks
   * The vendor code of the cloud service asset. Valid values:
   * - **0**: Alibaba Cloud.
   * - **3**: Tencent Cloud.
   * - **4**: Huawei Cloud.
   * - **5**: Azure.
   * - **7**: AWS.
   * - **14**: Volcengine.
   * - **16**: GCP.
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      id: 'Id',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      pathCnt: 'PathCnt',
      pathStatistics: 'PathStatistics',
      regionId: 'RegionId',
      tags: 'Tags',
      uuid: 'Uuid',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      id: 'number',
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      pathCnt: 'number',
      pathStatistics: ListRiskAttackSurfaceAssetsResponseBodyRiskAssetsPathStatistics,
      regionId: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
      uuid: 'string',
      vendor: 'number',
    };
  }

  validate() {
    if(this.pathStatistics && typeof (this.pathStatistics as any).validate === 'function') {
      (this.pathStatistics as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListRiskAttackSurfaceAssetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListRiskAttackSurfaceAssetsResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3956048F-9D73-5EDB-834B-4827BB48****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of risky assets. Each item represents an attack surface risk record where the cloud asset serves as the endpoint.
   */
  riskAssets?: ListRiskAttackSurfaceAssetsResponseBodyRiskAssets[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      riskAssets: 'RiskAssets',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: ListRiskAttackSurfaceAssetsResponseBodyPageInfo,
      requestId: 'string',
      riskAssets: { 'type': 'array', 'itemType': ListRiskAttackSurfaceAssetsResponseBodyRiskAssets },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.riskAssets)) {
      $dara.Model.validateArray(this.riskAssets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

