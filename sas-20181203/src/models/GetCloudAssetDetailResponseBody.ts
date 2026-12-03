// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCloudAssetDetailResponseBodyInstances extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the cloud asset has security alerts. Valid values:
   * - **YES**: Security alerts exist.
   * - **NO**: No security alerts exist.
   * 
   * @example
   * NO
   */
  alarmStatus?: string;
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
   * The name of the cloud asset subtype.
   * 
   * @example
   * INSTANCE
   */
  assetSubTypeName?: string;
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
   * 3
   */
  assetType?: number;
  /**
   * @remarks
   * The name of the cloud asset type.
   * 
   * @example
   * RDS
   */
  assetTypeName?: string;
  /**
   * @remarks
   * The time when the cloud asset instance was created. The value is a timestamp.
   * 
   * @example
   * 1607365213000
   */
  createdTime?: number;
  /**
   * @remarks
   * The details page URL of the cloud asset.
   */
  detailLink?: string;
  /**
   * @remarks
   * The instance ID of the cloud asset.
   * 
   * @example
   * rm-uf6t6u05n6g48****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name of the cloud asset.
   * 
   * @example
   * yztest-l***
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the instance.
   * 
   * @example
   * 1.2.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The detailed asset information.
   * 
   * @example
   * {"owner":{"displayName":"123","id":"123"},"intranetEndpoint":"oss-cn-shanghai-internal.aliyuncs.com","extranetEndpoint":"oss-cn-shanghai.aliyuncs.com","storageClass":"Standard","name":"test","location":"oss-cn-shanghai","creationDate":1629882579000,"region":"cn-shanghai"}
   */
  originalAssetInfo?: string;
  /**
   * @remarks
   * The region where the cloud asset resides.
   * > For the mappings between region IDs and region names, see [Regions and zones](https://help.aliyun.com/document_detail/40654.html).
   * 
   * @example
   * cn-hanghzou
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies whether the cloud asset has security risks. Valid values:
   * - **YES**: Security risks exist.
   * - **NO**: No security risks exist.
   * 
   * @example
   * NO
   */
  riskStatus?: string;
  /**
   * @remarks
   * The security information of the cloud asset.
   * 
   * @example
   * {\"seriousNum\":0,\"appNum\":0,\"baselineMedium\":0,\"remindNum\":0,\"imageVulNntf\":0,\"cveNum\":0,\"vul\":0,\"uuid\":\"rm-uf6t6u05n6g485o70\",\"emgNum\":0,\"weakPWNum\":0,\"imageMaliciousFileRemind\":0,\"imageBaselineMedium\":0,\"laterVulCount\":0,\"cmsNum\":0,\"imageMaliciousFileSerious\":0,\"agentlessMalicious\":0,\"suspNum\":0,\"imageBaselineHigh\":0,\"asapVulCount\":0,\"imageVulLater\":0,\"agentlessAll\":0,\"sysNum\":0,\"containerLater\":0,\"containerSuspicious\":0,\"imageBaselineNum\":0,\"newSuspicious\":0,\"nntfVulCount\":0,\"scaNum\":0,\"containerNntf\":0,\"health\":0,\"trojan\":0,\"suspicious\":0,\"imageMaliciousFileSuspicious\":0,\"containerRemind\":0,\"baselineLow\":0,\"imageVulAsap\":0,\"imageBaselineLow\":0,\"containerAsap\":0,\"agentlessBaseline\":0,\"agentlessVulSca\":0,\"agentlessVulCve\":0,\"containerSerious\":0,\"baselineHigh\":0,\"account\":0,\"baselineNum\":6}
   */
  securityInfo?: string;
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
  /**
   * @remarks
   * The account ID of the multi-cloud instance.
   * 
   * @example
   * 123
   */
  vendorUid?: string;
  /**
   * @remarks
   * The account name of the multi-cloud instance.
   * 
   * @example
   * test
   */
  vendorUserName?: string;
  static names(): { [key: string]: string } {
    return {
      alarmStatus: 'AlarmStatus',
      assetSubType: 'AssetSubType',
      assetSubTypeName: 'AssetSubTypeName',
      assetType: 'AssetType',
      assetTypeName: 'AssetTypeName',
      createdTime: 'CreatedTime',
      detailLink: 'DetailLink',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      originalAssetInfo: 'OriginalAssetInfo',
      regionId: 'RegionId',
      riskStatus: 'RiskStatus',
      securityInfo: 'SecurityInfo',
      vendor: 'Vendor',
      vendorUid: 'VendorUid',
      vendorUserName: 'VendorUserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmStatus: 'string',
      assetSubType: 'number',
      assetSubTypeName: 'string',
      assetType: 'number',
      assetTypeName: 'string',
      createdTime: 'number',
      detailLink: 'string',
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      originalAssetInfo: 'string',
      regionId: 'string',
      riskStatus: 'string',
      securityInfo: 'string',
      vendor: 'number',
      vendorUid: 'string',
      vendorUserName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCloudAssetDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of instances in the queried cloud asset list.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The list of detailed cloud asset information.
   */
  instances?: GetCloudAssetDetailResponseBodyInstances[];
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used for troubleshooting.
   * 
   * @example
   * CB45CAED-31C3-517A-8619-10F632D3****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      instances: 'Instances',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      instances: { 'type': 'array', 'itemType': GetCloudAssetDetailResponseBodyInstances },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

