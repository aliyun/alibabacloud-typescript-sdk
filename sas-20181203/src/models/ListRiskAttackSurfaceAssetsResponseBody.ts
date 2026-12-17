// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRiskAttackSurfaceAssetsResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page in a paging query.
   * 
   * @example
   * 0
   */
  count?: number;
  /**
   * @remarks
   * The current page number in a paging query.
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
   * The number of high-risk paths. A path is high-risk if its score is greater than or equal to the high-risk threshold. The default threshold is 80 and can be configured on the server.
   * 
   * @example
   * 0
   */
  highCnt?: number;
  /**
   * @remarks
   * The number of low-risk paths. A path is low-risk if its score is less than the medium-risk threshold. The default threshold is 50 and can be configured on the server.
   * 
   * @example
   * 0
   */
  lowCnt?: number;
  /**
   * @remarks
   * The number of medium-risk paths. A path is medium-risk if its score is greater than or equal to the medium-risk threshold and less than the high-risk threshold. The default medium-risk threshold is 50 and the default high-risk threshold is 80. You can configure both thresholds on the server.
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
   * The asset subtype code of the cloud asset. This code is interpreted together with AssetType. Known valid values:
   * - When AssetType is 0 (ECS), the value is **100**.
   * - When AssetType is 1 (Load balancing), **0** indicates CLB, **1** indicates ALB, and **3** indicates NLB.
   * - When AssetType is 9 (VPC), **0** indicates NAT, and **1** indicates EIP.
   * 
   * @example
   * 100
   */
  assetSubType?: number;
  /**
   * @remarks
   * The asset type code of the cloud asset in the cloud asset platform coding system. This code forms a triplet with Vendor and AssetSubType to identify the asset type. Known valid values:
   * - **0**: ECS.
   * - **1**: Load balancing (CLB, ALB, or NLB).
   * - **3**: RDS.
   * - **4**: MongoDB.
   * - **5**: Redis.
   * - **9**: VPC (NAT or EIP).
   * - **12**: CDN.
   * - **13**: Certificate.
   * - **17**: WAF.
   * - **18**: OSS.
   * - **30**: API Gateway.
   * - **38**: ECI.
   * - **40**: Function Compute.
   * - **50**: Domain name.
   * - **53**: PAI.
   * - **71**: Memcache.
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The ID of the risky asset record. You can use this ID as the value for the id filter key in Criteria.
   * 
   * @example
   * 1024
   */
  id?: number;
  /**
   * @remarks
   * The instance ID of the cloud asset.
   * 
   * @example
   * i-bp1g6wxdwps7s9dz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name. For ECS assets, the value is the machine name from the basic asset information in Security Center. For non-ECS assets, the value is the instance name from the cloud asset details. If the instance name is unavailable, the instance ID is used.
   * 
   * @example
   * abc_centos7.2_005
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the server. This field is returned only for ECS assets and is empty for non-ECS assets.
   * 
   * @example
   * 116.12.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the server. This field is returned only for ECS assets and is empty for non-ECS assets.
   * 
   * @example
   * 192.168.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The number of reachable attack paths that end at the asset. If no paths exist, 0 is returned.
   * 
   * @example
   * 0
   */
  pathCnt?: number;
  /**
   * @remarks
   * The statistics on the risk levels of attack paths that end at the asset. Paths are counted in tiers based on path scores and thresholds.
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
   * The list of risk tags for the asset.
   */
  tags?: string[];
  /**
   * @remarks
   * The UUID of the asset. For ECS assets, the value is the UUID of the Security Center agent on the server. For non-ECS assets, the value is the instance ID of the cloud asset.
   * 
   * @example
   * dd803d9e-a337-4add-9c5b-7d503e08****
   */
  uuid?: string;
  /**
   * @remarks
   * The vendor code of the cloud asset. Valid values:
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
   * The request ID. This ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 3956048F-9D73-5EDB-834B-4827BB48****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of risky assets. Each item represents an attack surface risk record where the cloud asset is the endpoint.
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

