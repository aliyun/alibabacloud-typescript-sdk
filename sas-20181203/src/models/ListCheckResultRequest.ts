// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckResultRequest extends $dara.Model {
  /**
   * @remarks
   * The list of check item IDs.
   */
  checkIds?: number[];
  /**
   * @remarks
   * The keyword for fuzzy search of check items.
   * 
   * @example
   * OSS
   */
  checkKey?: string;
  /**
   * @remarks
   * The source type of the Threat Detection Service check item.
   */
  checkTypes?: string[];
  /**
   * @remarks
   * The list of policy IDs.
   */
  configIds?: string[];
  /**
   * @remarks
   * The page number of the current page for a paging query.
   * 
   * @example
   * 2
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the check item supports custom parameters. Valid values:
   * 
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * true
   */
  customParam?: boolean;
  /**
   * @remarks
   * The instance IDs of the cloud services to query. Separate multiple instance IDs with commas (,).
   */
  instanceIds?: string[];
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
   */
  instanceTypes?: string[];
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The end time for the last check filter.
   * 
   * @example
   * 1794153700000
   */
  lastCheckTimeEnd?: number;
  /**
   * @remarks
   * The start time for the last check filter.
   * 
   * @example
   * 1794153600000
   */
  lastCheckTimeStart?: number;
  /**
   * @remarks
   * Specifies whether repair is supported. Valid values:
   * - **SUPPORT_REPAIR**: Supported.
   * - **NOT_SUPPORT_REPAIR**: Not supported.
   */
  operationTypes?: string[];
  /**
   * @remarks
   * The maximum number of entries per page for a paging query. Maximum value: 100.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the instance. Valid values:
   * 
   * - **cn-hangzhou**: China (Hangzhou).
   * - **ap-southeast-1**: Singapore.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of requirement IDs.
   */
  requirementIds?: number[];
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The risk levels of the check items. Separate multiple risk levels with commas (,). Valid values:
   * 
   * - **HIGH**: High.
   * - **MEDIUM**: Medium.
   * - **LOW**: Low.
   */
  riskLevels?: string[];
  /**
   * @remarks
   * The sort type for check items. Valid values:
   * 
   * - **RISK_LEVEL**: Risk level.
   * - **STATUS**: Check item status.
   */
  sortTypes?: string[];
  /**
   * @remarks
   * The list of standard IDs.
   */
  standardIds?: number[];
  /**
   * @remarks
   * The list of check item statuses. Separate multiple statuses with commas (,). Valid values:
   * 
   * - **PASS**: Passed.
   * - **NOT_PASS**: Not passed.
   * - **CHECKING**: Checking.
   * - **NOT_CHECK**: Not checked.
   * - **WHITELIST**: Whitelisted.
   * - **FAILED**: Failed.
   */
  statuses?: string[];
  /**
   * @remarks
   * Deletes the custom category in custom check items.
   */
  taskSources?: string[];
  /**
   * @remarks
   * The list of check standard types.
   */
  types?: string[];
  /**
   * @remarks
   * The cloud provider. Valid values:
   * - **ALIYUN**: Alibaba Cloud.
   * - **TENCENT**: Other cloud providers.
   * - **AWS**: Other cloud providers.
   * - **MICROSOFT**: Other cloud providers.
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      checkIds: 'CheckIds',
      checkKey: 'CheckKey',
      checkTypes: 'CheckTypes',
      configIds: 'ConfigIds',
      currentPage: 'CurrentPage',
      customParam: 'CustomParam',
      instanceIds: 'InstanceIds',
      instanceTypes: 'InstanceTypes',
      lang: 'Lang',
      lastCheckTimeEnd: 'LastCheckTimeEnd',
      lastCheckTimeStart: 'LastCheckTimeStart',
      operationTypes: 'OperationTypes',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      requirementIds: 'RequirementIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevels: 'RiskLevels',
      sortTypes: 'SortTypes',
      standardIds: 'StandardIds',
      statuses: 'Statuses',
      taskSources: 'TaskSources',
      types: 'Types',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkIds: { 'type': 'array', 'itemType': 'number' },
      checkKey: 'string',
      checkTypes: { 'type': 'array', 'itemType': 'string' },
      configIds: { 'type': 'array', 'itemType': 'string' },
      currentPage: 'number',
      customParam: 'boolean',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      instanceTypes: { 'type': 'array', 'itemType': 'string' },
      lang: 'string',
      lastCheckTimeEnd: 'number',
      lastCheckTimeStart: 'number',
      operationTypes: { 'type': 'array', 'itemType': 'string' },
      pageSize: 'number',
      regionId: 'string',
      requirementIds: { 'type': 'array', 'itemType': 'number' },
      resourceDirectoryAccountId: 'number',
      riskLevels: { 'type': 'array', 'itemType': 'string' },
      sortTypes: { 'type': 'array', 'itemType': 'string' },
      standardIds: { 'type': 'array', 'itemType': 'number' },
      statuses: { 'type': 'array', 'itemType': 'string' },
      taskSources: { 'type': 'array', 'itemType': 'string' },
      types: { 'type': 'array', 'itemType': 'string' },
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.checkIds)) {
      $dara.Model.validateArray(this.checkIds);
    }
    if(Array.isArray(this.checkTypes)) {
      $dara.Model.validateArray(this.checkTypes);
    }
    if(Array.isArray(this.configIds)) {
      $dara.Model.validateArray(this.configIds);
    }
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    if(Array.isArray(this.operationTypes)) {
      $dara.Model.validateArray(this.operationTypes);
    }
    if(Array.isArray(this.requirementIds)) {
      $dara.Model.validateArray(this.requirementIds);
    }
    if(Array.isArray(this.riskLevels)) {
      $dara.Model.validateArray(this.riskLevels);
    }
    if(Array.isArray(this.sortTypes)) {
      $dara.Model.validateArray(this.sortTypes);
    }
    if(Array.isArray(this.standardIds)) {
      $dara.Model.validateArray(this.standardIds);
    }
    if(Array.isArray(this.statuses)) {
      $dara.Model.validateArray(this.statuses);
    }
    if(Array.isArray(this.taskSources)) {
      $dara.Model.validateArray(this.taskSources);
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    if(Array.isArray(this.vendors)) {
      $dara.Model.validateArray(this.vendors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

