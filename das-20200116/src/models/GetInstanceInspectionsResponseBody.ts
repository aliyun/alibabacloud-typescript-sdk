// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceInspectionsResponseBodyDataListAutoFunction extends $dara.Model {
  /**
   * @remarks
   * The auto index creation and deletion status. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * - **2**: Not supported.
   * 
   * @example
   * 2
   */
  autoIndex?: number;
  /**
   * @remarks
   * The automatic SQL throttling status. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * - **2**: Not supported.
   * 
   * @example
   * 2
   */
  autoLimitedSql?: number;
  /**
   * @remarks
   * The automatic fragment reclamation status. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * - **2**: Not supported.
   * 
   * @example
   * 0
   */
  autoResourceOptimize?: number;
  /**
   * @remarks
   * The automatic elastic scaling status. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * - **2**: Not supported.
   * 
   * @example
   * 0
   */
  autoScale?: number;
  /**
   * @remarks
   * The event subscription status. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * - **2**: Not supported.
   * 
   * @example
   * 0
   */
  eventSubscription?: number;
  static names(): { [key: string]: string } {
    return {
      autoIndex: 'AutoIndex',
      autoLimitedSql: 'AutoLimitedSql',
      autoResourceOptimize: 'AutoResourceOptimize',
      autoScale: 'AutoScale',
      eventSubscription: 'EventSubscription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoIndex: 'number',
      autoLimitedSql: 'number',
      autoResourceOptimize: 'number',
      autoScale: 'number',
      eventSubscription: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceInspectionsResponseBodyDataListInstance extends $dara.Model {
  /**
   * @remarks
   * The account ID. You can obtain the logon account ID on the **Security Settings** page of **Account Management** in the Alibaba Cloud Management Console.
   * 
   * @example
   * 108398049688****
   */
  accountId?: string;
  /**
   * @remarks
   * The access mode of the instance. Valid values:
   * - **standard**: standard access mode.
   * - **safe**: database proxy mode.
   * 
   * @example
   * standard
   */
  category?: string;
  /**
   * @remarks
   * The CPU specifications. For example, a value of 8 indicates 8 CPU cores.
   * 
   * @example
   * 8
   */
  cpu?: string;
  /**
   * @remarks
   * The database engine. Valid values:
   * 
   * - **MySQL**
   * - **Redis**
   * - **PolarDBMySQL**
   * 
   * @example
   * MySQL
   */
  engine?: string;
  /**
   * @remarks
   * The database engine version.
   * 
   * @example
   * 8.0
   */
  engineVersion?: string;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * test-01
   */
  instanceAlias?: string;
  /**
   * @remarks
   * The database service to which the instance belongs. Valid values:
   * 
   * - **RDS**: cloud instances.
   * - **ECS**: self-managed instances on ECS instances.
   * - **IDC**: self-managed instances in data centers.
   * > IDC refers to a user data center.
   * 
   * @example
   * RDS
   */
  instanceArea?: string;
  /**
   * @remarks
   * The instance type.
   * 
   * @example
   * rds.mysql.s2.xlarge
   */
  instanceClass?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-bp10usoc1erj7****
   */
  instanceId?: string;
  /**
   * @remarks
   * The memory size of the database. Unit: MB.
   * 
   * @example
   * 32768
   */
  memory?: number;
  /**
   * @remarks
   * The network type of the instance.
   * 
   * @example
   * VPC
   */
  networkType?: string;
  /**
   * @remarks
   * The node ID of the instance.
   * 
   * @example
   * rm-bp10usoc1erj7****
   */
  nodeId?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The storage capacity. Unit: GB.
   * 
   * @example
   * 150
   */
  storage?: number;
  /**
   * @remarks
   * The UUID of the instance.
   * 
   * @example
   * hdm_3063db6792965c080a4bcb6e6304****
   */
  uuid?: string;
  /**
   * @remarks
   * The VPC ID of the instance.
   * 
   * @example
   * vpc-bp1knt7m55z9exoo7****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      category: 'Category',
      cpu: 'Cpu',
      engine: 'Engine',
      engineVersion: 'EngineVersion',
      instanceAlias: 'InstanceAlias',
      instanceArea: 'InstanceArea',
      instanceClass: 'InstanceClass',
      instanceId: 'InstanceId',
      memory: 'Memory',
      networkType: 'NetworkType',
      nodeId: 'NodeId',
      region: 'Region',
      storage: 'Storage',
      uuid: 'Uuid',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      category: 'string',
      cpu: 'string',
      engine: 'string',
      engineVersion: 'string',
      instanceAlias: 'string',
      instanceArea: 'string',
      instanceClass: 'string',
      instanceId: 'string',
      memory: 'number',
      networkType: 'string',
      nodeId: 'string',
      region: 'string',
      storage: 'number',
      uuid: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceInspectionsResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The enabling status of autonomy features.
   */
  autoFunction?: GetInstanceInspectionsResponseBodyDataListAutoFunction;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {}
   */
  data?: { [key: string]: any };
  /**
   * @remarks
   * The DAS Enterprise Edition status. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * - **2**: Not supported.
   * 
   * @example
   * 0
   */
  enableDasPro?: number;
  /**
   * @remarks
   * The end time of the task. The value is a UNIX timestamp in milliseconds.
   * > The end time must be later than the start time.
   * 
   * @example
   * 1608888296001
   */
  endTime?: number;
  /**
   * @remarks
   * The creation time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1603247192000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The instance information.
   */
  instance?: GetInstanceInspectionsResponseBodyDataListInstance;
  /**
   * @remarks
   * The inspection score.
   * 
   * @example
   * 100
   */
  score?: number;
  /**
   * @remarks
   * The details of score deductions.
   * 
   * @example
   * {
   *     "BigTable": {
   *         "score": -8,
   *         "metric": "BigTable",
   *         "module": "InstanceStorage"
   *     },
   *     "SlowLogDanger": {
   *         "score": -30,
   *         "metric": "SlowLogDanger",
   *         "module": "InstanceSql"
   *     },
   *     "ThreadRunningWarning": {
   *         "score": -3,
   *         "metric": "ThreadRunningWarning",
   *         "module": "ThreadRunning"
   *     }
   * }
   */
  scoreMap?: { [key: string]: any };
  /**
   * @remarks
   * The start time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1608888296000
   */
  startTime?: number;
  /**
   * @remarks
   * The inspection task status. Valid values:
   * 
   * - **0**: Pending execution.
   * - **1**: Executing.
   * - **2**: Inspection completed.
   * 
   * @example
   * 2
   */
  state?: number;
  /**
   * @remarks
   * The initiation type of the inspection task. Valid values:
   * 
   * - **0**: Automatic.
   * - **1**: Manual.
   * 
   * @example
   * 0
   */
  taskType?: number;
  static names(): { [key: string]: string } {
    return {
      autoFunction: 'AutoFunction',
      data: 'Data',
      enableDasPro: 'EnableDasPro',
      endTime: 'EndTime',
      gmtCreate: 'GmtCreate',
      instance: 'Instance',
      score: 'Score',
      scoreMap: 'ScoreMap',
      startTime: 'StartTime',
      state: 'State',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoFunction: GetInstanceInspectionsResponseBodyDataListAutoFunction,
      data: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      enableDasPro: 'number',
      endTime: 'number',
      gmtCreate: 'number',
      instance: GetInstanceInspectionsResponseBodyDataListInstance,
      score: 'number',
      scoreMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      startTime: 'number',
      state: 'number',
      taskType: 'number',
    };
  }

  validate() {
    if(this.autoFunction && typeof (this.autoFunction as any).validate === 'function') {
      (this.autoFunction as any).validate();
    }
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    if(this.instance && typeof (this.instance as any).validate === 'function') {
      (this.instance as any).validate();
    }
    if(this.scoreMap) {
      $dara.Model.validateMap(this.scoreMap);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceInspectionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of details.
   */
  list?: GetInstanceInspectionsResponseBodyDataList[];
  /**
   * @remarks
   * The page number. The value must be an integer greater than 0 and less than or equal to the maximum value of the Integer data type. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The maximum number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 4
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': GetInstanceInspectionsResponseBodyDataList },
      pageNo: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceInspectionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The details.
   */
  data?: GetInstanceInspectionsResponseBodyData;
  /**
   * @remarks
   * The returned message.
   * > If the request is successful, Successful is returned. If the request fails, an error message such as an error code is returned.
   * 
   * @example
   * Successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * B6D17591-B48B-4D31-9CD6-9B9796B2****
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the request was successful. Valid values:
   * 
   * - **true**: Successful.
   * - **false**: Failed.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetInstanceInspectionsResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

