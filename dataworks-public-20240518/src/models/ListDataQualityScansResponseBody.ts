// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataQualityScansResponseBodyPageInfoDataQualityScansComputeResourceRuntime extends $dara.Model {
  /**
   * @remarks
   * The type of the engine used. Only the E-MapReduce (EMR) compute engine supports this setting. Valid values:
   * 
   * - Hive: Hive SQL
   * - Spark: Spark SQL
   * - Kyuubi
   * 
   * @example
   * Hive
   */
  engine?: string;
  /**
   * @remarks
   * The advanced parameter settings when the Hive engine is used. Currently, only the queue can be configured by using mapreduce.job.queuename.
   * 
   * @example
   * mapreduce.job.queuename=dq_queue
   */
  hiveConf?: string;
  /**
   * @remarks
   * The advanced parameter settings when the Spark engine is used. Currently, only the queue can be configured by using spark.yarn.queue.
   * 
   * @example
   * spark.yarn.queue=dq_queue
   */
  sparkConf?: string;
  static names(): { [key: string]: string } {
    return {
      engine: 'Engine',
      hiveConf: 'HiveConf',
      sparkConf: 'SparkConf',
    };
  }

  static types(): { [key: string]: any } {
    return {
      engine: 'string',
      hiveConf: 'string',
      sparkConf: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBodyPageInfoDataQualityScansComputeResource extends $dara.Model {
  /**
   * @remarks
   * The workspace environment to which the compute engine belongs. Valid values:
   * 
   * - Prod: production environment
   * - Dev: development environment
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The name of the compute engine, which serves as a unique identifier.
   * 
   * @example
   * emr_cluster_001
   */
  name?: string;
  /**
   * @remarks
   * The advanced settings for the runtime of the data quality check.
   */
  runtime?: ListDataQualityScansResponseBodyPageInfoDataQualityScansComputeResourceRuntime;
  static names(): { [key: string]: string } {
    return {
      envType: 'EnvType',
      name: 'Name',
      runtime: 'Runtime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      envType: 'string',
      name: 'string',
      runtime: ListDataQualityScansResponseBodyPageInfoDataQualityScansComputeResourceRuntime,
    };
  }

  validate() {
    if(this.runtime && typeof (this.runtime as any).validate === 'function') {
      (this.runtime as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBodyPageInfoDataQualityScansHooks extends $dara.Model {
  /**
   * @remarks
   * The trigger condition of the hook. When this condition is met, the hook is triggered. Currently, only one expression syntax is supported:
   * 
   * Specify multiple groups of rule severity levels and rule check statuses. For example, `results.any { r -> r.status == \"Fail\" && r.rule.severity == \"Normal\" || r.status == \"Error\" && r.rule.severity == \"High\" || r.status == \"Warn\" && r.rule.severity == \"High\" }` indicates that among the rules that execute, if the check result of a rule with the severity of Normal is Fail, the check result of a rule with the severity of High is Error, or the check result of a rule with the severity of High is Warn, the condition is met. The valid values of severity in the conditional expression are the same as those in the spec. The valid values of status are the same as those in DataQualityResult.
   * 
   * @example
   * results.any { r -> r.status == \"Fail\" && r.rule.severity == \"Normal\" || r.status == \"Error\" && r.rule.severity == \"High\" || r.status == \"Warn\" && r.rule.severity == \"High\" }
   */
  condition?: string;
  /**
   * @remarks
   * The hook type. Valid values:
   * 
   * - BlockTaskInstance: blocks the scheduling of the task instance.
   * 
   * @example
   * BlockTaskInstance
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBodyPageInfoDataQualityScansParameters extends $dara.Model {
  /**
   * @remarks
   * The parameter name.
   * 
   * @example
   * dt
   */
  name?: string;
  /**
   * @remarks
   * The parameter value.
   * 
   * @example
   * $[yyyy-mm-dd-1]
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

export class ListDataQualityScansResponseBodyPageInfoDataQualityScansRuntimeResource extends $dara.Model {
  /**
   * @remarks
   * The number of compute units (CUs) consumed by the task runtime configuration.
   * 
   * @example
   * 0.25
   */
  cu?: number;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * Serverless_resource_group_xxxxx
   */
  id?: string;
  /**
   * @remarks
   * The image ID of the task runtime configuration.
   * 
   * @example
   * i-xxxxx
   */
  image?: string;
  static names(): { [key: string]: string } {
    return {
      cu: 'Cu',
      id: 'Id',
      image: 'Image',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      id: 'string',
      image: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBodyPageInfoDataQualityScansTrigger extends $dara.Model {
  /**
   * @remarks
   * The IDs of the scheduled tasks that trigger the data quality check when the trigger method is set to BySchedule.
   */
  taskIds?: number[];
  /**
   * @remarks
   * The trigger method of the data quality check. Valid values:
   * 
   * - ByManual: manual trigger. This is the default value.
   * - BySchedule: scheduled task instance trigger.
   * 
   * @example
   * BySchedule
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      taskIds: 'TaskIds',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      taskIds: { 'type': 'array', 'itemType': 'number' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.taskIds)) {
      $dara.Model.validateArray(this.taskIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBodyPageInfoDataQualityScans extends $dara.Model {
  /**
   * @remarks
   * The compute engine used when the data quality check runs. This parameter can be empty. If it is not specified, the data source connection specified in the spec is used.
   */
  computeResource?: ListDataQualityScansResponseBodyPageInfoDataQualityScansComputeResource;
  /**
   * @remarks
   * The creation time of the data quality check. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1694512304000
   */
  createTime?: number;
  /**
   * @remarks
   * The user who created the data quality check.
   * 
   * @example
   * 7892346529452
   */
  createUser?: string;
  /**
   * @remarks
   * The description of the data quality check task. The description can be up to 65,535 characters in length.
   * 
   * @example
   * This is a hourly run data quality evaluation plan.
   */
  description?: string;
  /**
   * @remarks
   * The hook configurations after the data quality check finishes running.
   */
  hooks?: ListDataQualityScansResponseBodyPageInfoDataQualityScansHooks[];
  /**
   * @remarks
   * The data quality check ID.
   * 
   * @example
   * 26433
   */
  id?: number;
  /**
   * @remarks
   * The update time of the data quality check. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1731550150000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The user ID of the user who last updated the data quality check.
   * 
   * @example
   * 23782382795249
   */
  modifyUser?: string;
  /**
   * @remarks
   * The name of the data quality check task. The name can contain digits, letters, Chinese characters, and half-width or full-width punctuation marks. It can be up to 255 characters in length.
   * 
   * @example
   * Hourly partition quality monitoring
   */
  name?: string;
  /**
   * @remarks
   * The user ID of the owner of the data quality check.
   * 
   * @example
   * 23782382795249
   */
  owner?: string;
  /**
   * @remarks
   * The execution parameters of the data quality check.
   */
  parameters?: ListDataQualityScansResponseBodyPageInfoDataQualityScansParameters[];
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * 59094
   */
  projectId?: number;
  /**
   * @remarks
   * The resource group used when the data quality check runs.
   */
  runtimeResource?: ListDataQualityScansResponseBodyPageInfoDataQualityScansRuntimeResource;
  /**
   * @remarks
   * The trigger settings of the data quality check.
   */
  trigger?: ListDataQualityScansResponseBodyPageInfoDataQualityScansTrigger;
  static names(): { [key: string]: string } {
    return {
      computeResource: 'ComputeResource',
      createTime: 'CreateTime',
      createUser: 'CreateUser',
      description: 'Description',
      hooks: 'Hooks',
      id: 'Id',
      modifyTime: 'ModifyTime',
      modifyUser: 'ModifyUser',
      name: 'Name',
      owner: 'Owner',
      parameters: 'Parameters',
      projectId: 'ProjectId',
      runtimeResource: 'RuntimeResource',
      trigger: 'Trigger',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeResource: ListDataQualityScansResponseBodyPageInfoDataQualityScansComputeResource,
      createTime: 'number',
      createUser: 'string',
      description: 'string',
      hooks: { 'type': 'array', 'itemType': ListDataQualityScansResponseBodyPageInfoDataQualityScansHooks },
      id: 'number',
      modifyTime: 'number',
      modifyUser: 'string',
      name: 'string',
      owner: 'string',
      parameters: { 'type': 'array', 'itemType': ListDataQualityScansResponseBodyPageInfoDataQualityScansParameters },
      projectId: 'number',
      runtimeResource: ListDataQualityScansResponseBodyPageInfoDataQualityScansRuntimeResource,
      trigger: ListDataQualityScansResponseBodyPageInfoDataQualityScansTrigger,
    };
  }

  validate() {
    if(this.computeResource && typeof (this.computeResource as any).validate === 'function') {
      (this.computeResource as any).validate();
    }
    if(Array.isArray(this.hooks)) {
      $dara.Model.validateArray(this.hooks);
    }
    if(Array.isArray(this.parameters)) {
      $dara.Model.validateArray(this.parameters);
    }
    if(this.runtimeResource && typeof (this.runtimeResource as any).validate === 'function') {
      (this.runtimeResource as any).validate();
    }
    if(this.trigger && typeof (this.trigger as any).validate === 'function') {
      (this.trigger as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The list of data quality checks.
   */
  dataQualityScans?: ListDataQualityScansResponseBodyPageInfoDataQualityScans[];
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
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of data quality checks that meet the query conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      dataQualityScans: 'DataQualityScans',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityScans: { 'type': 'array', 'itemType': ListDataQualityScansResponseBodyPageInfoDataQualityScans },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataQualityScans)) {
      $dara.Model.validateArray(this.dataQualityScans);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataQualityScansResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListDataQualityScansResponseBodyPageInfo;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc14115***159376359
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: ListDataQualityScansResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

