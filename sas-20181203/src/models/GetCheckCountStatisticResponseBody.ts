// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckCountStatisticResponseBodyCheckCountStatisticDTOCheckCountStatisticItems extends $dara.Model {
  /**
   * @remarks
   * The display name of the check item.
   * 
   * @example
   * Enable public network access
   */
  checkShowName?: string;
  /**
   * @remarks
   * The number of CPU cores of the server instance.
   * 
   * @example
   * 2
   */
  cores?: number;
  /**
   * @remarks
   * The instance ID of the cloud service.
   * 
   * @example
   * i-wz9bpxyu6t74qn9g****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name of the asset.
   * 
   * @example
   * launch-advisor-2021****
   */
  instanceName?: string;
  /**
   * @remarks
   * The subtype of the cloud service.
   * 
   * @example
   * 0
   */
  instanceSubType?: number;
  /**
   * @remarks
   * The asset subtype of the cloud service. Valid values:
   * 
   * - If **InstanceType** is set to **ECS**, valid values:
   *     - **INSTANCE**
   *     - **DISK**
   *     - **SECURITY_GROUP**
   * - If **InstanceType** is set to **ACR**, valid values:
   *     - **REPOSITORY_ENTERPRISE**
   *     - **REPOSITORY_PERSON**
   * - If **InstanceType** is set to **RAM**, valid values:
   *     - **ALIAS**
   *     - **USER**
   *     - **POLICY**
   *     - **GROUP**
   * - If **InstanceType** is set to **WAF**, valid values:
   *     - **DOMAIN**
   * - If **InstanceType** is set to other values, valid values:
   *     - **INSTANCE**
   * 
   * @example
   * INSTANCE
   */
  instanceSubTypeName?: string;
  /**
   * @remarks
   * The asset type. Valid values:  
   * - **0**: Cloud server
   * - **1**: load balancing
   * - **2**: NAT gateway
   * - **3**: ApsaraDB RDS database
   * - **4**: ApsaraDB for MongoDB database
   * - **5**: ApsaraDB for Redis database
   * - **6**: Container image
   * - **7**: Container
   * 
   * @example
   * 0
   */
  instanceType?: number;
  /**
   * @remarks
   * The asset type of the cloud service. Valid values:
   * 
   * - **ECS**: Elastic Compute Service (ECS)
   * - **SLB**: Server Load Balancer (SLB)
   * - **RDS**: ApsaraDB RDS
   * - **MONGODB**: ApsaraDB for MongoDB
   * - **KVSTORE**: ApsaraDB for Redis
   * - **ACR**: Container Registry
   * - **CSK**: Container Service for Kubernetes
   * - **VPC**: Virtual Private Cloud
   * - **ACTIONTRAIL**: ActionTrail
   * - **CDN**: Content Delivery Network
   * - **CAS**: Certificate Management Service (formerly SSL Certificates Service)
   * - **RDC**: Apsara DevOps
   * - **RAM**: Resource Access Management
   * - **DDOS**: Anti-DDoS
   * - **WAF**: Web Application Firewall
   * - **OSS**: Object Storage Service
   * - **POLARDB**: PolarDB
   * - **POSTGRESQL**: PostgreSQL
   * - **MSE**: Microservices Engine
   * - **NAS**: Apsara File Storage NAS
   * - **SDDP**: Sensitive Data Discovery and Protection
   * - **EIP**: Elastic IP Address
   * 
   * @example
   * ECS
   */
  instanceTypeName?: string;
  /**
   * @remarks
   * The public IP address of the server instance.
   * 
   * @example
   * 1.2.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the server instance.
   * 
   * @example
   * 1.2.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The kernel version of the instance.
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The number of risks.
   * 
   * @example
   * 22
   */
  riskCount?: number;
  /**
   * @remarks
   * The UUID of the server instance.
   * 
   * @example
   * c9107c04-942f-40c1-981a-f1c1****
   */
  uuid?: string;
  /**
   * @remarks
   * The cloud service provider. Valid values:
   * - **0**: Alibaba Cloud
   * - **3**: Tencent Cloud
   * - **4**: Huawei Cloud
   * - **5**: Microsoft Azure
   * - **7**: Amazon Web Services (AWS)
   * - **14**: Volcengine
   * - **16**: Google Cloud
   * - **17**: CTyun
   * - **18**: Baidu Cloud
   * - **19**: UCloud
   * - **20**: Kingsoft Cloud
   * - **21**: Oracle Cloud
   * 
   * @example
   * 0
   */
  vendor?: number;
  /**
   * @remarks
   * The name of the cloud service provider.
   * 
   * @example
   * Alibaba Cloud
   */
  vendorShowName?: string;
  /**
   * @remarks
   * The ID of the VPC to which the server instance belongs.
   * 
   * @example
   * vpc-uf60agqq65bs98zoo****
   */
  vpcInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      checkShowName: 'CheckShowName',
      cores: 'Cores',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      instanceSubType: 'InstanceSubType',
      instanceSubTypeName: 'InstanceSubTypeName',
      instanceType: 'InstanceType',
      instanceTypeName: 'InstanceTypeName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      os: 'Os',
      regionId: 'RegionId',
      riskCount: 'RiskCount',
      uuid: 'Uuid',
      vendor: 'Vendor',
      vendorShowName: 'VendorShowName',
      vpcInstanceId: 'VpcInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkShowName: 'string',
      cores: 'number',
      instanceId: 'string',
      instanceName: 'string',
      instanceSubType: 'number',
      instanceSubTypeName: 'string',
      instanceType: 'number',
      instanceTypeName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      os: 'string',
      regionId: 'string',
      riskCount: 'number',
      uuid: 'string',
      vendor: 'number',
      vendorShowName: 'string',
      vpcInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckCountStatisticResponseBodyCheckCountStatisticDTO extends $dara.Model {
  /**
   * @remarks
   * The statistical results for risk items.
   */
  checkCountStatisticItems?: GetCheckCountStatisticResponseBodyCheckCountStatisticDTOCheckCountStatisticItems[];
  /**
   * @remarks
   * The data statistics type. Valid values:
   * - **user**: The top 5 over-authorized users.
   * - **role**: The top 5 over-authorized roles.
   * - **instance**: The top 5 risky cloud services.
   * - **host**: The top 5 servers with baseline risks.
   * 
   * @example
   * instance
   */
  statisticType?: string;
  static names(): { [key: string]: string } {
    return {
      checkCountStatisticItems: 'CheckCountStatisticItems',
      statisticType: 'StatisticType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkCountStatisticItems: { 'type': 'array', 'itemType': GetCheckCountStatisticResponseBodyCheckCountStatisticDTOCheckCountStatisticItems },
      statisticType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkCountStatisticItems)) {
      $dara.Model.validateArray(this.checkCountStatisticItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckCountStatisticResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of statistical results for risk items.
   */
  checkCountStatisticDTO?: GetCheckCountStatisticResponseBodyCheckCountStatisticDTO;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 20456DD5-5CBF-5015-9173-12CA4246B***
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      checkCountStatisticDTO: 'CheckCountStatisticDTO',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkCountStatisticDTO: GetCheckCountStatisticResponseBodyCheckCountStatisticDTO,
      requestId: 'string',
    };
  }

  validate() {
    if(this.checkCountStatisticDTO && typeof (this.checkCountStatisticDTO as any).validate === 'function') {
      (this.checkCountStatisticDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

