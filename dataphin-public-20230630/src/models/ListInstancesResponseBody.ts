// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesResponseBodyPageResultDataNodeInfoBriefResourceGroupDto extends $dara.Model {
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-123456
   */
  id?: string;
  /**
   * @remarks
   * The resource group name.
   * 
   * @example
   * Default resource group
   */
  name?: string;
  /**
   * @remarks
   * The resource group status.
   * 
   * @example
   * NORMAL
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoConfigBriefResourceGroupDto extends $dara.Model {
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-123456
   */
  id?: string;
  /**
   * @remarks
   * The resource group name.
   * 
   * @example
   * Default resource group
   */
  name?: string;
  /**
   * @remarks
   * The resource group status.
   * 
   * @example
   * NORMAL
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoCreator extends $dara.Model {
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 21313112
   */
  id?: string;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * xx test
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoDirectoryConfig extends $dara.Model {
  /**
   * @remarks
   * The directory path.
   * 
   * @example
   * /Default directory
   */
  directory?: string;
  /**
   * @remarks
   * The menu tree type, which is consistent with the enumeration defined in the resource subdomain.
   * 
   * @example
   * 3
   */
  treeNodeCategory?: number;
  static names(): { [key: string]: string } {
    return {
      directory: 'Directory',
      treeNodeCategory: 'TreeNodeCategory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directory: 'string',
      treeNodeCategory: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoModifier extends $dara.Model {
  /**
   * @remarks
   * The username.
   * 
   * @example
   * 21313112
   */
  id?: string;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * xx test
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoNodeTaskTagList extends $dara.Model {
  /**
   * @remarks
   * The tag ID.
   * 
   * @example
   * 123
   */
  tagId?: number;
  /**
   * @remarks
   * The task tag name.
   * 
   * @example
   * Key task
   */
  taskTagName?: string;
  static names(): { [key: string]: string } {
    return {
      tagId: 'TagId',
      taskTagName: 'TaskTagName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagId: 'number',
      taskTagName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoOwnerList extends $dara.Model {
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 21313112
   */
  id?: string;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * xx test
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfoProjectDTO extends $dara.Model {
  /**
   * @remarks
   * The project mode.
   * 
   * @example
   * DEV
   */
  modeEnum?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * 123456789
   */
  projectId?: number;
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * Sample project
   */
  projectName?: string;
  /**
   * @remarks
   * The Chinese project name.
   * 
   * @example
   * Sample project
   */
  projectNameCn?: string;
  /**
   * @remarks
   * The project type.
   * 
   * @example
   * NORMAL
   */
  projectType?: string;
  static names(): { [key: string]: string } {
    return {
      modeEnum: 'ModeEnum',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      projectNameCn: 'ProjectNameCn',
      projectType: 'ProjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modeEnum: 'string',
      projectId: 'number',
      projectName: 'string',
      projectNameCn: 'string',
      projectType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultDataNodeInfo extends $dara.Model {
  /**
   * @remarks
   * The business unit ID.
   * 
   * @example
   * 123
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The business unit.
   * 
   * @example
   * xx test
   */
  bizUnitName?: string;
  /**
   * @remarks
   * The resource group information.
   */
  briefResourceGroupDto?: ListInstancesResponseBodyPageResultDataNodeInfoBriefResourceGroupDto;
  /**
   * @remarks
   * The configured resource group information.
   */
  configBriefResourceGroupDto?: ListInstancesResponseBodyPageResultDataNodeInfoConfigBriefResourceGroupDto;
  /**
   * @remarks
   * The creation time in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2024-05-30 16:47:13
   */
  createTime?: string;
  /**
   * @remarks
   * The creator of the node.
   */
  creator?: ListInstancesResponseBodyPageResultDataNodeInfoCreator;
  /**
   * @remarks
   * The description of the node.
   * 
   * @example
   * xx test
   */
  description?: string;
  /**
   * @remarks
   * The directory configuration.
   */
  directoryConfig?: ListInstancesResponseBodyPageResultDataNodeInfoDirectoryConfig;
  /**
   * @remarks
   * Specifies whether dry-run mode is enabled.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The source of the node.
   * 
   * @example
   * DATA_PROCES
   */
  from?: string;
  /**
   * @remarks
   * Specifies whether the development environment is available.
   * 
   * @example
   * false
   */
  hasDev?: boolean;
  /**
   * @remarks
   * Specifies whether the production environment is available.
   * 
   * @example
   * true
   */
  hasProd?: boolean;
  /**
   * @remarks
   * HTTP path
   * 
   * @example
   * /api/example
   */
  httpPath?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * n_132331
   */
  id?: string;
  /**
   * @remarks
   * The last modified time.
   * 
   * @example
   * 2024-05-30 16:47:13
   */
  lastModifiedTime?: string;
  /**
   * @remarks
   * The modifier.
   */
  modifier?: ListInstancesResponseBodyPageResultDataNodeInfoModifier;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * xx test
   */
  name?: string;
  /**
   * @remarks
   * The task tag list.
   */
  nodeTaskTagList?: ListInstancesResponseBodyPageResultDataNodeInfoNodeTaskTagList[];
  /**
   * @remarks
   * The output table information.
   * 
   * @example
   * ["project.schema.table"]
   */
  outputTables?: string[];
  /**
   * @remarks
   * The owner.
   */
  ownerList?: ListInstancesResponseBodyPageResultDataNodeInfoOwnerList[];
  /**
   * @remarks
   * The priorities. Valid values:
   * - HIGHEST
   * - HIGH
   * - MIDDLE
   * - LOW
   * - LOWEST
   */
  priorityList?: string[];
  /**
   * @remarks
   * The processing method.
   * 
   * @example
   * ["SQL"]
   */
  processWays?: string[];
  /**
   * @remarks
   * The project information.
   */
  projectDTO?: ListInstancesResponseBodyPageResultDataNodeInfoProjectDTO;
  /**
   * @remarks
   * The resource groups used for running the node.
   */
  resourceGroupList?: string[];
  /**
   * @remarks
   * Specifies whether scheduling is paused.
   * 
   * @example
   * false
   */
  schedulePaused?: boolean;
  /**
   * @remarks
   * The scheduling period.
   */
  schedulePeriodList?: string[];
  /**
   * @remarks
   * The source systems.
   * 
   * @example
   * ["ODPS"]
   */
  sourceSystems?: string[];
  /**
   * @remarks
   * The sub-business types. Valid values:
   * - MAX_COMPUTE_SQL
   * - HIVE_SQL
   * - SHELL
   * - PYTHON
   * - ONE_SERVICE_SQL
   * - DATABASE_SQL
   * 
   * @example
   * SHELL
   */
  subDetailType?: string;
  /**
   * @remarks
   * The tag information.
   * 
   * @example
   * {"originalTaskTag":"mode=NORMAL"}
   */
  tag?: string;
  /**
   * @remarks
   * The task group.
   * 
   * @example
   * Default task group
   */
  taskGroup?: string;
  /**
   * @remarks
   * The task tag ID list.
   * 
   * @example
   * [123]
   */
  taskTagIdList?: number[];
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 30001011
   */
  tenant?: number;
  /**
   * @remarks
   * The business type of the node. Valid values:
   * - SCRIPT: script
   * - LOGICAL_TABLE: logical table
   * 
   * @example
   * DATA_PROCES
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      bizUnitName: 'BizUnitName',
      briefResourceGroupDto: 'BriefResourceGroupDto',
      configBriefResourceGroupDto: 'ConfigBriefResourceGroupDto',
      createTime: 'CreateTime',
      creator: 'Creator',
      description: 'Description',
      directoryConfig: 'DirectoryConfig',
      dryRun: 'DryRun',
      from: 'From',
      hasDev: 'HasDev',
      hasProd: 'HasProd',
      httpPath: 'HttpPath',
      id: 'Id',
      lastModifiedTime: 'LastModifiedTime',
      modifier: 'Modifier',
      name: 'Name',
      nodeTaskTagList: 'NodeTaskTagList',
      outputTables: 'OutputTables',
      ownerList: 'OwnerList',
      priorityList: 'PriorityList',
      processWays: 'ProcessWays',
      projectDTO: 'ProjectDTO',
      resourceGroupList: 'ResourceGroupList',
      schedulePaused: 'SchedulePaused',
      schedulePeriodList: 'SchedulePeriodList',
      sourceSystems: 'SourceSystems',
      subDetailType: 'SubDetailType',
      tag: 'Tag',
      taskGroup: 'TaskGroup',
      taskTagIdList: 'TaskTagIdList',
      tenant: 'Tenant',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizUnitId: 'number',
      bizUnitName: 'string',
      briefResourceGroupDto: ListInstancesResponseBodyPageResultDataNodeInfoBriefResourceGroupDto,
      configBriefResourceGroupDto: ListInstancesResponseBodyPageResultDataNodeInfoConfigBriefResourceGroupDto,
      createTime: 'string',
      creator: ListInstancesResponseBodyPageResultDataNodeInfoCreator,
      description: 'string',
      directoryConfig: ListInstancesResponseBodyPageResultDataNodeInfoDirectoryConfig,
      dryRun: 'boolean',
      from: 'string',
      hasDev: 'boolean',
      hasProd: 'boolean',
      httpPath: 'string',
      id: 'string',
      lastModifiedTime: 'string',
      modifier: ListInstancesResponseBodyPageResultDataNodeInfoModifier,
      name: 'string',
      nodeTaskTagList: { 'type': 'array', 'itemType': ListInstancesResponseBodyPageResultDataNodeInfoNodeTaskTagList },
      outputTables: { 'type': 'array', 'itemType': 'string' },
      ownerList: { 'type': 'array', 'itemType': ListInstancesResponseBodyPageResultDataNodeInfoOwnerList },
      priorityList: { 'type': 'array', 'itemType': 'string' },
      processWays: { 'type': 'array', 'itemType': 'string' },
      projectDTO: ListInstancesResponseBodyPageResultDataNodeInfoProjectDTO,
      resourceGroupList: { 'type': 'array', 'itemType': 'string' },
      schedulePaused: 'boolean',
      schedulePeriodList: { 'type': 'array', 'itemType': 'string' },
      sourceSystems: { 'type': 'array', 'itemType': 'string' },
      subDetailType: 'string',
      tag: 'string',
      taskGroup: 'string',
      taskTagIdList: { 'type': 'array', 'itemType': 'number' },
      tenant: 'number',
      type: 'string',
    };
  }

  validate() {
    if(this.briefResourceGroupDto && typeof (this.briefResourceGroupDto as any).validate === 'function') {
      (this.briefResourceGroupDto as any).validate();
    }
    if(this.configBriefResourceGroupDto && typeof (this.configBriefResourceGroupDto as any).validate === 'function') {
      (this.configBriefResourceGroupDto as any).validate();
    }
    if(this.creator && typeof (this.creator as any).validate === 'function') {
      (this.creator as any).validate();
    }
    if(this.directoryConfig && typeof (this.directoryConfig as any).validate === 'function') {
      (this.directoryConfig as any).validate();
    }
    if(this.modifier && typeof (this.modifier as any).validate === 'function') {
      (this.modifier as any).validate();
    }
    if(Array.isArray(this.nodeTaskTagList)) {
      $dara.Model.validateArray(this.nodeTaskTagList);
    }
    if(Array.isArray(this.outputTables)) {
      $dara.Model.validateArray(this.outputTables);
    }
    if(Array.isArray(this.ownerList)) {
      $dara.Model.validateArray(this.ownerList);
    }
    if(Array.isArray(this.priorityList)) {
      $dara.Model.validateArray(this.priorityList);
    }
    if(Array.isArray(this.processWays)) {
      $dara.Model.validateArray(this.processWays);
    }
    if(this.projectDTO && typeof (this.projectDTO as any).validate === 'function') {
      (this.projectDTO as any).validate();
    }
    if(Array.isArray(this.resourceGroupList)) {
      $dara.Model.validateArray(this.resourceGroupList);
    }
    if(Array.isArray(this.schedulePeriodList)) {
      $dara.Model.validateArray(this.schedulePeriodList);
    }
    if(Array.isArray(this.sourceSystems)) {
      $dara.Model.validateArray(this.sourceSystems);
    }
    if(Array.isArray(this.taskTagIdList)) {
      $dara.Model.validateArray(this.taskTagIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResultData extends $dara.Model {
  /**
   * @remarks
   * The number of automatic retries by the system.
   * 
   * @example
   * 1
   */
  autoRetryTimes?: number;
  /**
   * @remarks
   * The name of the baseline to which the instance belongs.
   * 
   * @example
   * ["基线A"]
   */
  belongBaselineName?: string[];
  /**
   * @remarks
   * The business date. The format is YYYY-MM-DD.
   * 
   * @example
   * 2024-05-30
   */
  bizDate?: string;
  /**
   * @remarks
   * The scheduled time. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2024-05-30 16:47:13
   */
  dueTime?: string;
  /**
   * @remarks
   * The execution duration, in seconds.
   * 
   * @example
   * 60s
   */
  duration?: string;
  /**
   * @remarks
   * The execution end time.
   * 
   * @example
   * 1767323105000
   */
  endExecuteTime?: number;
  /**
   * @remarks
   * The node extension information, which includes specific information for instances of different business systems, such as the file ID of a pipeline, whether a logical table is a hierarchy dimension, mid node information, and the instance output name.
   * 
   * @example
   * {"originalTaskTag":"fileId=7879062140670328","env":"prod","sop_output_name":["yn08zs2l6ak86ie53asam81k82cgm3x3"],"fileId":"7879062140670328"}
   */
  extendInfo?: string;
  /**
   * @remarks
   * Indicates whether a related baseline exists.
   */
  hasRelatedBaseline?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * t_23231
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the instance is a daily instance in a non-scheduling period.
   */
  inNonSchedulePeriod?: boolean;
  /**
   * @remarks
   * The sequence number of the hourly or minutely instance.
   * 
   * @example
   * 1
   */
  index?: number;
  /**
   * @remarks
   * The node details.
   */
  nodeInfo?: ListInstancesResponseBodyPageResultDataNodeInfo;
  /**
   * @remarks
   * The number of retries, which is equal to the number of runs minus one.
   * 
   * @example
   * 0
   */
  retryTimes?: number;
  /**
   * @remarks
   * Indicates whether the instance is scheduled within a scheduling period. The elements are true or false strings.
   * 
   * @example
   * ["true"]
   */
  scheduleInPeriod?: string[];
  /**
   * @remarks
   * The execution start time.
   * 
   * @example
   * 1767323045000
   */
  startExecuteTime?: number;
  /**
   * @remarks
   * The instance status.
   */
  statusList?: string[];
  /**
   * @remarks
   * The type of the instance, such as data backfill, periodic, or manual.
   * 
   * @example
   * NORMAL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      autoRetryTimes: 'AutoRetryTimes',
      belongBaselineName: 'BelongBaselineName',
      bizDate: 'BizDate',
      dueTime: 'DueTime',
      duration: 'Duration',
      endExecuteTime: 'EndExecuteTime',
      extendInfo: 'ExtendInfo',
      hasRelatedBaseline: 'HasRelatedBaseline',
      id: 'Id',
      inNonSchedulePeriod: 'InNonSchedulePeriod',
      index: 'Index',
      nodeInfo: 'NodeInfo',
      retryTimes: 'RetryTimes',
      scheduleInPeriod: 'ScheduleInPeriod',
      startExecuteTime: 'StartExecuteTime',
      statusList: 'StatusList',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRetryTimes: 'number',
      belongBaselineName: { 'type': 'array', 'itemType': 'string' },
      bizDate: 'string',
      dueTime: 'string',
      duration: 'string',
      endExecuteTime: 'number',
      extendInfo: 'string',
      hasRelatedBaseline: 'boolean',
      id: 'string',
      inNonSchedulePeriod: 'boolean',
      index: 'number',
      nodeInfo: ListInstancesResponseBodyPageResultDataNodeInfo,
      retryTimes: 'number',
      scheduleInPeriod: { 'type': 'array', 'itemType': 'string' },
      startExecuteTime: 'number',
      statusList: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.belongBaselineName)) {
      $dara.Model.validateArray(this.belongBaselineName);
    }
    if(this.nodeInfo && typeof (this.nodeInfo as any).validate === 'function') {
      (this.nodeInfo as any).validate();
    }
    if(Array.isArray(this.scheduleInPeriod)) {
      $dara.Model.validateArray(this.scheduleInPeriod);
    }
    if(Array.isArray(this.statusList)) {
      $dara.Model.validateArray(this.statusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyPageResult extends $dara.Model {
  /**
   * @remarks
   * The paginated records.
   */
  data?: ListInstancesResponseBodyPageResultData[];
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 107
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListInstancesResponseBodyPageResultData },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. A value of OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code returned by the backend.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The pagination result.
   */
  pageResult?: ListInstancesResponseBodyPageResult;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      pageResult: 'PageResult',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      pageResult: ListInstancesResponseBodyPageResult,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.pageResult && typeof (this.pageResult as any).validate === 'function') {
      (this.pageResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

