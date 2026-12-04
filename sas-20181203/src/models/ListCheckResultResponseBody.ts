// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckResultResponseBodyChecksCheckPolicies extends $dara.Model {
  /**
   * @remarks
   * The requirement ID of the check item.
   * 
   * @example
   * 2
   */
  requirementId?: number;
  /**
   * @remarks
   * The display name of the requirement for the check item.
   * 
   * @example
   * Alibaba cloud OSS best security practices
   */
  requirementShowName?: string;
  /**
   * @remarks
   * The section ID of the check item.
   * 
   * @example
   * 3
   */
  sectionId?: number;
  /**
   * @remarks
   * The display name of the section for the check item.
   * 
   * @example
   * Log Audit
   */
  sectionShowName?: string;
  /**
   * @remarks
   * The standard ID of the check item.
   * 
   * @example
   * 1
   */
  standardId?: number;
  /**
   * @remarks
   * The display name of the standard for the check item.
   * 
   * @example
   * Best security practices
   */
  standardShowName?: string;
  static names(): { [key: string]: string } {
    return {
      requirementId: 'RequirementId',
      requirementShowName: 'RequirementShowName',
      sectionId: 'SectionId',
      sectionShowName: 'SectionShowName',
      standardId: 'StandardId',
      standardShowName: 'StandardShowName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requirementId: 'number',
      requirementShowName: 'string',
      sectionId: 'number',
      sectionShowName: 'string',
      standardId: 'number',
      standardShowName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckResultResponseBodyChecks extends $dara.Model {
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
   * The asset type. Valid values:  
   * - **0**: Elastic Computing Service server.
   * - **1**: load balancing SLB.
   * - **2**: NAT gateway.
   * - **3**: RDS database.
   * - **4**: MongoDB database.
   * - **5**: Redis database.
   * - **6**: Container image.
   * - **7**: Container.
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The provider of the asset. Valid values:
   * - **0**: Alibaba Cloud.
   * - **3**: Other cloud providers.
   * - **4**: Other cloud providers.
   * - **5**: Other cloud providers.
   * - **7**: Other cloud providers.
   * 
   * @example
   * 3
   */
  assetVendor?: number;
  /**
   * @remarks
   * The check item ID.
   * 
   * @example
   * 5
   */
  checkId?: number;
  /**
   * @remarks
   * The check item policies.
   */
  checkPolicies?: ListCheckResultResponseBodyChecksCheckPolicies[];
  /**
   * @remarks
   * The billing type of the check item. Valid values:
   * 
   * - **0**: Paid check item.
   * - **1**: Free check item.
   * 
   * @example
   * 1
   */
  checkSaleType?: number;
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * OSS-PublicReadOpenManifestFileWithoutEncryption
   */
  checkShowName?: string;
  /**
   * @remarks
   * The source type of the Threat Detection Service check item. Valid values:
   *  - **CUSTOM**: Custom.
   *  - **SYSTEM**: Predefined by the Threat Detection Service platform.
   * 
   * @example
   * SYSTEM
   */
  checkType?: string;
  /**
   * @remarks
   * The timestamp of the first check, in milliseconds.
   * 
   * @example
   * 1794153600000
   */
  firstCheckTime?: number;
  /**
   * @remarks
   * The asset subtype of the cloud service. Valid values:
   * 
   * - If **InstanceType** is set to **ECS**, valid values are:
   *     - **INSTANCE**
   *     - **DISK**
   *     - **SECURITY_GROUP**
   * - If **InstanceType** is set to **ACR**, valid values are:
   *     - **REPOSITORY_ENTERPRISE**
   *     - **REPOSITORY_PERSON**
   * - If **InstanceType** is set to **RAM**, valid values are:
   *     - **ALIAS**
   *     - **USER**
   *     - **POLICY**
   *     - **GROUP**
   * - If **InstanceType** is set to **WAF**, valid values are:
   *     - **DOMAIN**
   * - If **InstanceType** is set to other values, valid values are:
   *     - **INSTANCE**
   * 
   * @example
   * DISK
   */
  instanceSubType?: string;
  /**
   * @remarks
   * The asset types of the cloud services. Valid values:
   * 
   * - **ECS**: Elastic Compute Service (ECS) server.
   * - **SLB**: load balancing.
   * - **RDS**: RDS database.
   * - **MONGODB**: MongoDB database.
   * - **KVSTORE**: Redis database.
   * - **ACR**: Container Registry.
   * - **CSK**: Container Service for Kubernetes.
   * - **VPC**: Virtual Private Cloud (VPC).
   * - **ACTIONTRAIL**: ActionTrail.
   * - **CDN**: Content Delivery Network (CDN).
   * - **CAS**: Certificate Management Service.
   * - **RDC**: Apsara Devops.
   * - **RAM**: Resource Access Management (RAM).
   * - **DDOS**: distributed deny of service.
   * - **WAF**: Web Application Firewall (WAF).
   * - **OSS**: Object Storage Service (OSS).
   * - **POLARDB**: PolarDB.
   * - **POSTGRESQL**: PostgreSQL.
   * - **MSE**: Microservices Engine (MSE).
   * - **NAS**: File Storage NAS.
   * - **SDDP**: Data Security Center.
   * - **EIP**: Elastic IP Address (EIP).
   * 
   * @example
   * ECS
   */
  instanceType?: string;
  /**
   * @remarks
   * The timestamp of the latest check, in milliseconds.
   * 
   * @example
   * 1657793398000
   */
  lastCheckTime?: number;
  /**
   * @remarks
   * Specifies whether repair is supported. Valid values:
   * - **SUPPORT_REPAIR**: Supported.
   * - **NOT_SUPPORT_REPAIR**: Not supported.
   * 
   * @example
   * NOT_SUPPORT_REPAIR
   */
  operationType?: string;
  /**
   * @remarks
   * The risk level of the check item. Valid values:
   * 
   * - **HIGH**: High.
   * - **MEDIUM**: Medium.
   * - **LOW**: Low.
   * 
   * @example
   * HIGH
   */
  riskLevel?: string;
  /**
   * @remarks
   * The status of the check item. Valid values:
   * 
   * - **PASS**: Passed.
   * - **NOT_PASS**: Not passed.
   * - **CHECKING**: Checking.
   * - **NOT_CHECK**: Not checked.
   * - **WHITELIST**: Whitelisted.
   * - **FAILED**: Failed.
   * 
   * @example
   * PASS
   */
  status?: string;
  /**
   * @remarks
   * The abnormal status message of the check item.
   * 
   * @example
   * TIMEOUT
   */
  statusMessage?: string;
  /**
   * @remarks
   * The ID of the check task.
   * 
   * @example
   * 64
   */
  taskId?: string;
  /**
   * @remarks
   * Specifies whether the check depends on the TRIAL permission.
   * 
   * @example
   * true
   */
  trialPermission?: boolean;
  /**
   * @remarks
   * Specifies whether the check item requires enabling ActionTrail data delivery for more than 30 days to build a behavior baseline. Valid values:
   * - **1**: Required.
   * - **0**: Not required.
   * 
   * @example
   * 1
   */
  trialPermissionType?: number;
  /**
   * @remarks
   * The cloud provider value.
   * 
   * @example
   * ALIYUN
   */
  vendor?: string;
  /**
   * @remarks
   * The cloud provider name.
   * 
   * @example
   * Aliyun
   */
  vendorShowName?: string;
  static names(): { [key: string]: string } {
    return {
      assetSubType: 'AssetSubType',
      assetType: 'AssetType',
      assetVendor: 'AssetVendor',
      checkId: 'CheckId',
      checkPolicies: 'CheckPolicies',
      checkSaleType: 'CheckSaleType',
      checkShowName: 'CheckShowName',
      checkType: 'CheckType',
      firstCheckTime: 'FirstCheckTime',
      instanceSubType: 'InstanceSubType',
      instanceType: 'InstanceType',
      lastCheckTime: 'LastCheckTime',
      operationType: 'OperationType',
      riskLevel: 'RiskLevel',
      status: 'Status',
      statusMessage: 'StatusMessage',
      taskId: 'TaskId',
      trialPermission: 'TrialPermission',
      trialPermissionType: 'TrialPermissionType',
      vendor: 'Vendor',
      vendorShowName: 'VendorShowName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSubType: 'number',
      assetType: 'number',
      assetVendor: 'number',
      checkId: 'number',
      checkPolicies: { 'type': 'array', 'itemType': ListCheckResultResponseBodyChecksCheckPolicies },
      checkSaleType: 'number',
      checkShowName: 'string',
      checkType: 'string',
      firstCheckTime: 'number',
      instanceSubType: 'string',
      instanceType: 'string',
      lastCheckTime: 'number',
      operationType: 'string',
      riskLevel: 'string',
      status: 'string',
      statusMessage: 'string',
      taskId: 'string',
      trialPermission: 'boolean',
      trialPermissionType: 'number',
      vendor: 'string',
      vendorShowName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkPolicies)) {
      $dara.Model.validateArray(this.checkPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckResultResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page for a paging query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page for a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries per page for a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 100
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

export class ListCheckResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of check item information.
   */
  checks?: ListCheckResultResponseBodyChecks[];
  /**
   * @remarks
   * The page information for a paging query.
   */
  pageInfo?: ListCheckResultResponseBodyPageInfo;
  /**
   * @remarks
   * The unique identifier generated by Alibaba Cloud for the request.
   * 
   * @example
   * F9B6DD67-B289-5406-B35C-B0F4A217S23
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      checks: 'Checks',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checks: { 'type': 'array', 'itemType': ListCheckResultResponseBodyChecks },
      pageInfo: ListCheckResultResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checks)) {
      $dara.Model.validateArray(this.checks);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

