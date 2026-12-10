// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHybridMonitorTaskListResponseBodyTaskListAttachLabels extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * key1
   */
  name?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * value1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListMatchExpress extends $dara.Model {
  /**
   * @remarks
   * The matching method for the instance name. Valid values:
   * 
   * - startWith: prefix match.
   * - endWith: suffix match.
   * - all: matches all.
   * - equals: exact match.
   * - contains: includes.
   * - notContains: does not include.
   * 
   * @example
   * all
   */
  function?: string;
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * The value of the instance name.
   * 
   * @example
   * ECS_instance1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      function: 'Function',
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: 'string',
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigExpress extends $dara.Model {
  /**
   * @remarks
   * The alias of the arithmetic operation result of the extended fields in the SLS log statistical results.
   * 
   * @example
   * SuccRate
   */
  alias?: string;
  /**
   * @remarks
   * The arithmetic operation result of the extended fields in the SLS log statistical results.
   * 
   * @example
   * success_count
   */
  express?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      express: 'Express',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      express: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigFilterFilters extends $dara.Model {
  /**
   * @remarks
   * The filtering method for the parameter value in SLS logs. Valid values:
   * - contain: includes.
   * - notContain: does not include.
   * - >: greater than.
   * - <: less than.
   * - =: equal to.
   * - !=: not equal to.
   * - >=: greater than or equal to.
   * - <=: less than or equal to.
   * 
   * @example
   * =
   */
  operator?: string;
  /**
   * @remarks
   * The name of the parameter to be filtered in SLS logs.
   * 
   * @example
   * host
   */
  SLSKeyName?: string;
  /**
   * @remarks
   * The filtering value of the parameter in SLS logs.
   * 
   * @example
   * 200
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      operator: 'Operator',
      SLSKeyName: 'SLSKeyName',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operator: 'string',
      SLSKeyName: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigFilter extends $dara.Model {
  /**
   * @remarks
   * The filtering conditions for parameters in SLS logs.
   */
  filters?: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigFilterFilters[];
  /**
   * @remarks
   * The logical relationship between multiple parameter filtering conditions. Valid values:
   * 
   * - and: Logs are processed only when all filtering conditions are met. This is the default value.
   * - or: Logs are processed when any filtering condition is met.
   * 
   * @example
   * and
   */
  relation?: string;
  static names(): { [key: string]: string } {
    return {
      filters: 'Filters',
      relation: 'Relation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filters: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigFilterFilters },
      relation: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigGroupBy extends $dara.Model {
  /**
   * @remarks
   * The alias of the SLS log statistical result.
   * 
   * @example
   * ApiResult
   */
  alias?: string;
  /**
   * @remarks
   * The name of the parameter for SLS log statistics.
   * 
   * @example
   * code
   */
  SLSKeyName?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      SLSKeyName: 'SLSKeyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      SLSKeyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigStatistics extends $dara.Model {
  /**
   * @remarks
   * The alias of the SLS log statistical result.
   * 
   * @example
   * level_count
   */
  alias?: string;
  /**
   * @remarks
   * The aggregation method used to process log data based on the selected statistical method within the calculation period. Valid values:
   * - count: counts the occurrences.
   * - sum: calculates the sum.
   * - avg: calculates the average value.
   * - max: calculates the maximum value.
   * - min: calculates the minimum value.
   * - value: samples data within the period.
   * - countps: calculates the average number of occurrences per second for a specified field within the statistical period.
   * - sumps: calculates the average sum per second for a specified field within the statistical period.
   * - distinct: counts the number of times a specified field appears after deduplication within the statistical period.
   * - distribution: calculates the number of times a field value falls within a specific range.
   * - percentile: calculates the percentile of a field value, such as P50.
   * 
   * @example
   * count
   */
  function?: string;
  /**
   * @remarks
   * The statistical value of SLS logs.
   * 
   * - If Function is distribution, this parameter specifies the lower limit of the statistical range. For example, to count the number of 2XX HTTP status codes, enter 200.
   * 
   * - If Function is percentile, this parameter specifies the percentile of the statistical distribution. For example, 0.5 represents P50.
   * 
   * @example
   * 200
   */
  parameter1?: string;
  /**
   * @remarks
   * The statistical value of SLS logs.
   * 
   * > This parameter is required only when Function is distribution. It specifies the upper limit of the statistical range. For example, to count the number of 2XX HTTP status codes, enter 299.
   * 
   * @example
   * 299
   */
  parameter2?: string;
  /**
   * @remarks
   * The name of the parameter for SLS log statistics.
   * 
   * @example
   * name
   */
  SLSKeyName?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      function: 'Function',
      parameter1: 'Parameter1',
      parameter2: 'Parameter2',
      SLSKeyName: 'SLSKeyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      function: 'string',
      parameter1: 'string',
      parameter2: 'string',
      SLSKeyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfig extends $dara.Model {
  /**
   * @remarks
   * The arithmetic operation result of the extended fields in the SLS log statistical results.
   */
  express?: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigExpress[];
  /**
   * @remarks
   * The filtering conditions for parameters in SLS logs.
   */
  filter?: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigFilter;
  /**
   * @remarks
   * Aggregates data by dimension, which is equivalent to the GROUP BY clause in SQL.
   */
  groupBy?: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigGroupBy[];
  /**
   * @remarks
   * The statistical method for SLS logs.
   */
  statistics?: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigStatistics[];
  static names(): { [key: string]: string } {
    return {
      express: 'Express',
      filter: 'Filter',
      groupBy: 'GroupBy',
      statistics: 'Statistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      express: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigExpress },
      filter: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigFilter,
      groupBy: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigGroupBy },
      statistics: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfigStatistics },
    };
  }

  validate() {
    if(Array.isArray(this.express)) {
      $dara.Model.validateArray(this.express);
    }
    if(this.filter && typeof (this.filter as any).validate === 'function') {
      (this.filter as any).validate();
    }
    if(Array.isArray(this.groupBy)) {
      $dara.Model.validateArray(this.groupBy);
    }
    if(Array.isArray(this.statistics)) {
      $dara.Model.validateArray(this.statistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBodyTaskList extends $dara.Model {
  /**
   * @remarks
   * The tags of the monitoring task.
   */
  attachLabels?: DescribeHybridMonitorTaskListResponseBodyTaskListAttachLabels[];
  /**
   * @remarks
   * The interval at which the CloudMonitor agent collects host monitoring data. Valid values:
   * 
   * - 15
   * - 30
   * - 60
   * 
   * Unit: seconds.
   * 
   * @example
   * 60
   */
  collectInterval?: number;
  /**
   * @remarks
   * The endpoint from which the CloudMonitor agent collects host monitoring data.
   * 
   * @example
   * http://localhost
   */
  collectTargetEndpoint?: string;
  /**
   * @remarks
   * The relative path used by the CloudMonitor agent for data collection.
   * 
   * @example
   * /metrics
   */
  collectTargetPath?: string;
  /**
   * @remarks
   * The type of the collection target, such as Spring, Tomcat, Nginx, Tengine, JVM, Redis, and MySQL.
   * 
   * @example
   * nginx
   */
  collectTargetType?: string;
  /**
   * @remarks
   * The timeout period for the CloudMonitor agent to collect host monitoring data. Valid values:
   * 
   * - 0
   * - 15
   * - 30
   * - 60
   * 
   * Unit: seconds.
   * 
   * @example
   * 15
   */
  collectTimout?: number;
  /**
   * @remarks
   * The timestamp when the monitoring task was created.
   * 
   * Unit: milliseconds.
   * 
   * @example
   * 1639382496000
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the monitoring task.
   * 
   * @example
   * aliyun
   */
  description?: string;
  /**
   * @remarks
   * The additional information of the instance.
   * 
   * @example
   * test
   */
  extraInfo?: string;
  /**
   * @remarks
   * The ID of the application group.
   * 
   * @example
   * 3607****
   */
  groupId?: string;
  /**
   * @remarks
   * The list of instances from which monitoring data is collected in batches.
   */
  instances?: string[];
  /**
   * @example
   * C:\UserData\log\*.Log
   */
  logFilePath?: string;
  /**
   * @remarks
   * The calculation method for local log monitoring.
   * 
   * @example
   * [{"metric": "metric1","filters": [{"column": "filed2","type": "include","values": ["222222"]}],"groupBys": [{"column": "filed3","name": "filed3"}],"calculates": [{"column": "field1","name": "avg","type": "avg"}]},{"metric": "metric2","filters": [{"column": "field1","type": "include","values": ["11111"]}],"groupBys": [{"column": "filed2","name": "filed2"}],"calculates": [{"column": "field1","name": "avg","type": "avg"}]}]
   */
  logProcess?: string;
  /**
   * @remarks
   * The sample of local log data.
   * 
   * @example
   * {"logContent":"100.116.134.26 1119 - [13/Aug/2019:16:55:46 +0800] POST metrichub-cn-hongkong.aliyun.com /agent/metrics/putLines 200 0 \"-\" \"127.0.0.1:7001\" \"Go-http-client/1.1\" \"-\" \"-\" \"0a98a21a15656865460656276e\"","addData":{"field1":["1119","1119"],"filed2":["POSTx","POST"],"filed3":["true","200"]}}
   */
  logSample?: string;
  /**
   * @remarks
   * The splitting results of binary log data based on different matching modes.
   * 
   * > The matching modes for binary log data include the full regex mode, delimiter mode, and JSON mode.
   * 
   * @example
   * {"type": "regex","regex": "\\d+\\.\\d+\\.\\d+\\.\\d+\\s+(\\d+)\\s+\\S+\\s+\[\\d+/\\S+/\\d+:\\d+:\\d+:\\d+\\s+\\+\\d+\\]\\s+(\\S+)\\s+\\S+\\s+/\\S+/\\S+/\\S+\\s+(\\d+)","columns": [{"name": "field1"},{"name": "filed2","translate": {"default": "-","mappings": [{"from": "(\\w+)","to": "$1x","type": "regex"}]}},{"name": "filed3","translate": {"default": "-","mappings": [{"from": "NumberRange(100,300)","to": "true","type": "function"}]}}]}
   */
  logSplit?: string;
  /**
   * @remarks
   * The matching conditions for instances in the application group.
   */
  matchExpress?: DescribeHybridMonitorTaskListResponseBodyTaskListMatchExpress[];
  /**
   * @remarks
   * The logical relationship between the instance filtering conditions of the monitoring task. Valid values:
   * 
   * - or: OR.
   * - and: AND.
   * 
   * @example
   * or
   */
  matchExpressRelation?: string;
  /**
   * @remarks
   * The namespace to which the host belongs.
   * 
   * @example
   * aliyun
   */
  namespace?: string;
  /**
   * @remarks
   * The network type of the host. Valid values:
   * 
   * - vpc: Virtual Private Cloud (VPC).
   * - Internet: Internet.
   * 
   * @example
   * vpc
   */
  networkType?: string;
  /**
   * @remarks
   * The configuration information of Simple Log Service (SLS) log data.
   * 
   * @example
   * {"express": [],"filter": {"filters": [{"key": "task_type","operator": "=","value": "1"}]},"groupby": [{"alias": "isp","key": "isp","sqlKey": "t.`isp`","valueKey": "isp"}],"interval": 60,"labels": [{"name": "__cms_app__","type": 0,"value": "sitemonitor"}],"statistics": [{"alias": "http_dns_time_avg","function": "avg","key": "http_dns_time"}]}
   */
  SLSProcess?: string;
  /**
   * @remarks
   * The SLS log configuration.
   * 
   * > This parameter is returned only when TaskType is aliyun_sls.
   */
  SLSProcessConfig?: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfig;
  /**
   * @remarks
   * The ID of the member.
   * 
   * > This parameter is returned only when you use a management account to call this operation.
   * 
   * @example
   * 120886317861****
   */
  targetUserId?: string;
  /**
   * @remarks
   * The ID of the monitoring task.
   * 
   * @example
   * 36****
   */
  taskId?: string;
  /**
   * @remarks
   * The name of the monitoring task.
   * 
   * @example
   * aliyun_task
   */
  taskName?: string;
  /**
   * @remarks
   * The type of the monitoring task. Valid values:
   * 
   * - aliyun_fc: data import tasks for Alibaba Cloud services.
   * - aliyun_sls: metrics for Simple Log Service (SLS) logs.
   * 
   * @example
   * aliyun_sls
   */
  taskType?: string;
  /**
   * @remarks
   * The region to which the host belongs.
   * 
   * @example
   * cn-hangzhou
   */
  uploadRegion?: string;
  /**
   * @remarks
   * The configuration file of the Alibaba Cloud service that is connected to Hybrid Cloud Monitoring.
   * 
   * - namespace: the namespace of the Alibaba Cloud service.
   * - metric_list: the metrics of the Alibaba Cloud service.
   * 
   * @example
   * products:- namespace: acs_ecs_dashboard metric_info: - metric_list: - cpu_total
   */
  YARMConfig?: string;
  static names(): { [key: string]: string } {
    return {
      attachLabels: 'AttachLabels',
      collectInterval: 'CollectInterval',
      collectTargetEndpoint: 'CollectTargetEndpoint',
      collectTargetPath: 'CollectTargetPath',
      collectTargetType: 'CollectTargetType',
      collectTimout: 'CollectTimout',
      createTime: 'CreateTime',
      description: 'Description',
      extraInfo: 'ExtraInfo',
      groupId: 'GroupId',
      instances: 'Instances',
      logFilePath: 'LogFilePath',
      logProcess: 'LogProcess',
      logSample: 'LogSample',
      logSplit: 'LogSplit',
      matchExpress: 'MatchExpress',
      matchExpressRelation: 'MatchExpressRelation',
      namespace: 'Namespace',
      networkType: 'NetworkType',
      SLSProcess: 'SLSProcess',
      SLSProcessConfig: 'SLSProcessConfig',
      targetUserId: 'TargetUserId',
      taskId: 'TaskId',
      taskName: 'TaskName',
      taskType: 'TaskType',
      uploadRegion: 'UploadRegion',
      YARMConfig: 'YARMConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachLabels: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskListAttachLabels },
      collectInterval: 'number',
      collectTargetEndpoint: 'string',
      collectTargetPath: 'string',
      collectTargetType: 'string',
      collectTimout: 'number',
      createTime: 'string',
      description: 'string',
      extraInfo: 'string',
      groupId: 'string',
      instances: { 'type': 'array', 'itemType': 'string' },
      logFilePath: 'string',
      logProcess: 'string',
      logSample: 'string',
      logSplit: 'string',
      matchExpress: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskListMatchExpress },
      matchExpressRelation: 'string',
      namespace: 'string',
      networkType: 'string',
      SLSProcess: 'string',
      SLSProcessConfig: DescribeHybridMonitorTaskListResponseBodyTaskListSLSProcessConfig,
      targetUserId: 'string',
      taskId: 'string',
      taskName: 'string',
      taskType: 'string',
      uploadRegion: 'string',
      YARMConfig: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attachLabels)) {
      $dara.Model.validateArray(this.attachLabels);
    }
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    if(Array.isArray(this.matchExpress)) {
      $dara.Model.validateArray(this.matchExpress);
    }
    if(this.SLSProcessConfig && typeof (this.SLSProcessConfig as any).validate === 'function') {
      (this.SLSProcessConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHybridMonitorTaskListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The HTTP status code.
   * 
   * > A status code of 200 indicates that the operation was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * - If the operation is successful, success is returned.
   * - If the operation fails, an error message is returned.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 11145B76-566A-5D80-A8A3-FAD98D310079
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation was successful. Valid values:
   * 
   * - true: The operation was successful.
   * 
   * - false: The operation failed.
   * 
   * @example
   * true
   */
  success?: string;
  /**
   * @remarks
   * The list of monitoring tasks.
   */
  taskList?: DescribeHybridMonitorTaskListResponseBodyTaskList[];
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      taskList: 'TaskList',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'string',
      taskList: { 'type': 'array', 'itemType': DescribeHybridMonitorTaskListResponseBodyTaskList },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.taskList)) {
      $dara.Model.validateArray(this.taskList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

