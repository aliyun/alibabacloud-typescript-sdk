// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAttackSurfacePathEventRequest extends $dara.Model {
  /**
   * @remarks
   * The region ID of the asset. This parameter is actually required. If it is left empty, an invalid parameter error is returned.
   * 
   * @example
   * cn-hangzhou
   */
  assetRegionId?: string;
  /**
   * @remarks
   * The subtype encoding of the cloud service asset, which is interpreted together with AssetType. Valid values:
   * - When AssetType is **0** (ECS): **100**.
   * - When AssetType is **1** (load balancing): **0** for CLB, **1** for ALB, and **3** for NLB.
   * - When AssetType is **9** (VPC): **0** for NAT and **1** for EIP.
   * This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * 100
   */
  assetSubType?: number;
  /**
   * @remarks
   * The asset type encoding of the cloud service asset in the cloud asset platform encoding system. This parameter forms a triplet with Vendor and AssetSubType to locate the asset type. Valid values:
   * - **0**: ECS.
   * - **1**: load balancing (CLB/ALB/NLB).
   * - **3**: ApsaraDB RDS.
   * - **4**: ApsaraDB for MongoDB.
   * - **5**: ApsaraDB for Redis.
   * - **9**: VPC (NAT/EIP).
   * - **12**: Alibaba Cloud CDN.
   * - **13**: Certificate.
   * - **17**: WAF.
   * - **18**: OSS.
   * - **30**: API Gateway.
   * - **38**: ECI.
   * - **40**: Function Compute.
   * - **50**: Domain name.
   * - **53**: PAI.
   * - **71**: ApsaraDB for Memcache.
   * This parameter is required and used together with Vendor, AssetSubType, region, and instance ID to locate the destination asset.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The advanced filter conditions in JSON string format. The structure is {"combinator":"AND or OR","rules":[{"name":"filter key","operator":"operator","value":"filter value"}]}. The rules can be nested. Supported filter keys:
   * - **pathName**: Fuzzy match by path name description.
   * - **pathVerifyStatus**: The path verification status. If the operator is **NE**, it means not equal to; otherwise, it means equal to. Valid values: **NOT_TRIGGERED** (verification not triggered), **PROCESSING** (verifying), **COMPLETED** (completed), **FAILED** (failed), and **TIMEOUT** (timed out).
   * 
   * @example
   * {"combinator":"AND","rules":[{"name":"pathVerifyStatus","operator":"NE","value":"NOT_TRIGGERED"}]}
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the returned page. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The instance ID of the destination asset. This parameter is actually required. If it is left empty, an invalid parameter error is returned.
   * 
   * @example
   * i-bp1g6wxdwps7s9dz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The rendering language for the path name and path type descriptions. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging in a paged query. Default value: **10**. Maximum value: 200.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
   * This parameter is required and used to locate the destination asset of the path.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetRegionId: 'AssetRegionId',
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      instanceId: 'InstanceId',
      lang: 'Lang',
      pageSize: 'PageSize',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetRegionId: 'string',
      assetSubType: 'number',
      assetType: 'number',
      criteria: 'string',
      currentPage: 'number',
      instanceId: 'string',
      lang: 'string',
      pageSize: 'number',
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

