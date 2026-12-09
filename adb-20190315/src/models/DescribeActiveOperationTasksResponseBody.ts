// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeActiveOperationTasksResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the event can be canceled. Valid values:
   * 
   * - 0: no
   * 
   * - 1: yes
   * 
   * @example
   * 1
   */
  allowCancel?: string;
  /**
   * @remarks
   * Specifies whether the time can be modified. Valid values:
   * 
   * - 0: no
   * 
   * - 1: yes
   * 
   * @example
   * 0
   */
  allowChange?: string;
  /**
   * @remarks
   * The change level.
   * 
   * @example
   * all
   */
  changeLevel?: string;
  /**
   * @remarks
   * The change level in English.
   * 
   * @example
   * Risk repairment
   */
  changeLevelEn?: string;
  /**
   * @remarks
   * The change level in Chinese.
   * 
   * @example
   * System maintenance
   */
  changeLevelZh?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2021-06-15T16:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The current availability zone.
   * 
   * @example
   * cn-beijing-k
   */
  currentAVZ?: string;
  /**
   * @remarks
   * The database type.
   * 
   * @example
   * analyticdb
   */
  dbType?: string;
  /**
   * @remarks
   * The database version.
   * 
   * @example
   * 3.0
   */
  dbVersion?: string;
  /**
   * @remarks
   * The deadline.
   * 
   * @example
   * 2021-06-15T16:00:00Z
   */
  deadline?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 2389899
   */
  id?: number;
  /**
   * @remarks
   * The impact.
   * 
   * @example
   * TransientDisconnectionAndMinorVersionUpgrade
   */
  impact?: string;
  /**
   * @remarks
   * The impact description in English.
   * 
   * @example
   * Transient instance disconnection, minor version upgrade
   */
  impactEn?: string;
  /**
   * @remarks
   * The impact description in Chinese.
   * 
   * @example
   * Instance transient disconnection, minor version update
   */
  impactZh?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * The description of the cluster to be maintained
   */
  insComment?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * am-2ze307ym37t762hnl
   */
  insName?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 2021-06-15T16:00:00Z
   */
  modifiedTime?: string;
  /**
   * @remarks
   * The preparation interval.
   * 
   * @example
   * 03:00:00
   */
  prepareInterval?: string;
  /**
   * @remarks
   * The region.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The result information.
   * 
   * @example
   * The result information of the O&M task
   */
  resultInfo?: string;
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 2021-06-15T16:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status. Valid values:
   * 
   * - 3: pending
   * 
   * - 4: running
   * 
   * @example
   * 3
   */
  status?: number;
  /**
   * @remarks
   * The list of sub-instances.
   */
  subInsNames?: string[];
  /**
   * @remarks
   * The switchover time.
   * 
   * @example
   * 2021-06-15T16:00:00Z
   */
  switchTime?: string;
  /**
   * @remarks
   * The task parameters.
   * 
   * @example
   * {\"outer_user_params\":{\"TargetMinorVersion\":\"3.2.2.6\",\"detailCode\":\"OldKernelVersionUpgrade\",\"cancelCode\":\"OutOfNewFeatureAndStability\"},\"params\":{},\"internal_params\":{\"instanceInfo\":[],\"destHostInfo\":[]}}
   */
  taskParams?: string;
  /**
   * @remarks
   * The task type.
   * 
   * @example
   * rds_apsaradb_upgrade
   */
  taskType?: string;
  /**
   * @remarks
   * The task type in English.
   * 
   * @example
   * Minor version update
   */
  taskTypeEn?: string;
  /**
   * @remarks
   * The task type in Chinese.
   * 
   * @example
   * Minor version upgrade
   */
  taskTypeZh?: string;
  static names(): { [key: string]: string } {
    return {
      allowCancel: 'AllowCancel',
      allowChange: 'AllowChange',
      changeLevel: 'ChangeLevel',
      changeLevelEn: 'ChangeLevelEn',
      changeLevelZh: 'ChangeLevelZh',
      createdTime: 'CreatedTime',
      currentAVZ: 'CurrentAVZ',
      dbType: 'DbType',
      dbVersion: 'DbVersion',
      deadline: 'Deadline',
      id: 'Id',
      impact: 'Impact',
      impactEn: 'ImpactEn',
      impactZh: 'ImpactZh',
      insComment: 'InsComment',
      insName: 'InsName',
      modifiedTime: 'ModifiedTime',
      prepareInterval: 'PrepareInterval',
      region: 'Region',
      resultInfo: 'ResultInfo',
      startTime: 'StartTime',
      status: 'Status',
      subInsNames: 'SubInsNames',
      switchTime: 'SwitchTime',
      taskParams: 'TaskParams',
      taskType: 'TaskType',
      taskTypeEn: 'TaskTypeEn',
      taskTypeZh: 'TaskTypeZh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowCancel: 'string',
      allowChange: 'string',
      changeLevel: 'string',
      changeLevelEn: 'string',
      changeLevelZh: 'string',
      createdTime: 'string',
      currentAVZ: 'string',
      dbType: 'string',
      dbVersion: 'string',
      deadline: 'string',
      id: 'number',
      impact: 'string',
      impactEn: 'string',
      impactZh: 'string',
      insComment: 'string',
      insName: 'string',
      modifiedTime: 'string',
      prepareInterval: 'string',
      region: 'string',
      resultInfo: 'string',
      startTime: 'string',
      status: 'number',
      subInsNames: { 'type': 'array', 'itemType': 'string' },
      switchTime: 'string',
      taskParams: 'string',
      taskType: 'string',
      taskTypeEn: 'string',
      taskTypeZh: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.subInsNames)) {
      $dara.Model.validateArray(this.subInsNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeActiveOperationTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of items.
   */
  items?: DescribeActiveOperationTasksResponseBodyItems[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 12
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 421794A3-72A5-5D27-9E8B-A75A4C503E17
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 20
   */
  totalRecordCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalRecordCount: 'TotalRecordCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': DescribeActiveOperationTasksResponseBodyItems },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalRecordCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

