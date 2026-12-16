// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityScanResponseBodyDataQualityScanComputeResourceRuntime extends $dara.Model {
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
   * The additional parameter settings when the Hive engine is used. Currently, only the queue can be configured by using mapreduce.job.queuename.
   * 
   * @example
   * {"mapreduce.job.queuename": "dq_queue"}
   */
  hiveConf?: { [key: string]: any };
  /**
   * @remarks
   * The additional parameter settings when the Spark engine is used. Currently, only the queue can be configured by using spark.yarn.queue.
   * 
   * @example
   * {"spark.yarn.queue": "dq_queue"}
   */
  sparkConf?: { [key: string]: any };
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
      hiveConf: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      sparkConf: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.hiveConf) {
      $dara.Model.validateMap(this.hiveConf);
    }
    if(this.sparkConf) {
      $dara.Model.validateMap(this.sparkConf);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataQualityScanResponseBodyDataQualityScanComputeResource extends $dara.Model {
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
   * polardb_to_holo
   */
  name?: string;
  /**
   * @remarks
   * The additional settings for the data quality scan at runtime.
   */
  runtime?: GetDataQualityScanResponseBodyDataQualityScanComputeResourceRuntime;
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
      runtime: GetDataQualityScanResponseBodyDataQualityScanComputeResourceRuntime,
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

export class GetDataQualityScanResponseBodyDataQualityScanHooks extends $dara.Model {
  /**
   * @remarks
   * The trigger condition of the hook. When this condition is met, the hook is triggered. Currently, only one expression syntax is supported:
   * 
   * - Specify multiple groups of rule severity levels and rule check statuses. For example, `results.any { r -> r.status == \"Fail\" && r.rule.severity == \"Normal\" || r.status == \"Error\" && r.rule.severity == \"High\" || r.status == \"Warn\" && r.rule.severity == \"High\" }` indicates that when you execute the rules, if the check result of a rule with the severity of Normal is Fail, the check result of a rule with the severity of High is Error, or the check result of a rule with the severity of High is Warn, the condition is met. The enumerations of severity in the conditional expression are consistent with those in the spec, and the enumerations of status are consistent with those in DataQualityResult.
   * 
   * @example
   * results.any { r -> r.status == \"Fail\" && r.rule.severity == \"Normal\" || r.status == \"Error\" && r.rule.severity == \"High\" || r.status == \"Warn\" && r.rule.severity == \"High\" }
   */
  condition?: string;
  /**
   * @remarks
   * The type of the hook. Valid values:
   * 
   * - BlockTaskInstance: blocks the scheduling of the node instance.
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

export class GetDataQualityScanResponseBodyDataQualityScanParameters extends $dara.Model {
  /**
   * @remarks
   * The name of the parameter.
   * 
   * @example
   * e2e_autolabel
   */
  name?: string;
  /**
   * @remarks
   * The value of the parameter.
   * 
   * @example
   * 10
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

export class GetDataQualityScanResponseBodyDataQualityScanRuntimeResource extends $dara.Model {
  /**
   * @remarks
   * The reserved compute units (CUs) of the resource group.
   * 
   * @example
   * 10
   */
  cu?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * 122878
   */
  id?: string;
  /**
   * @remarks
   * The ID of the image used for the runtime configuration.
   * 
   * @example
   * hp-tlp-e2e-repo-registry-vpc.cn-heyuan-acdr-1.cr.aliyuncs.com/hp-service/worker:9b28b6d-202506091008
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

export class GetDataQualityScanResponseBodyDataQualityScanTrigger extends $dara.Model {
  /**
   * @remarks
   * The IDs of the scheduled nodes that trigger the data quality scan when the trigger method is set to BySchedule.
   */
  taskIds?: number[];
  /**
   * @remarks
   * The trigger method of the data quality scan. Valid values:
   * 
   * - ByManual: manually triggered, which is the default value.
   * - BySchedule: triggered by a scheduled node instance.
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

export class GetDataQualityScanResponseBodyDataQualityScan extends $dara.Model {
  /**
   * @remarks
   * The compute engine used when the data quality scan runs. This parameter can be left empty. If it is not specified, the data source connection specified in the spec is used.
   */
  computeResource?: GetDataQualityScanResponseBodyDataQualityScanComputeResource;
  /**
   * @remarks
   * The time when the data quality scan was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1731550150000
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the user who created the data quality scan.
   * 
   * @example
   * 2374924198591250
   */
  createUser?: string;
  /**
   * @remarks
   * The description of the data quality scan.
   * 
   * @example
   * aily data quality scanning of ods tables.
   */
  description?: string;
  /**
   * @remarks
   * The hook configuration after the data quality scan finishes running.
   */
  hooks?: GetDataQualityScanResponseBodyDataQualityScanHooks[];
  /**
   * @remarks
   * The ID of the data quality scan.
   * 
   * @example
   * 10001
   */
  id?: number;
  /**
   * @remarks
   * The time when the data quality scan was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1731550150000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The ID of the user who last modified the data quality scan.
   * 
   * @example
   * 23482597582479
   */
  modifyUser?: string;
  /**
   * @remarks
   * The name of the data quality scan.
   * 
   * @example
   * data_quality_scan_001
   */
  name?: string;
  /**
   * @remarks
   * The ID of the owner of the data quality scan.
   * 
   * @example
   * 231263586109857423
   */
  owner?: string;
  /**
   * @remarks
   * The execution parameters defined for the data quality scan.
   */
  parameters?: GetDataQualityScanResponseBodyDataQualityScanParameters[];
  /**
   * @remarks
   * The ID of the DataWorks workspace to which the data quality scan belongs. You can obtain the workspace ID by calling the [ListProjects](https://help.aliyun.com/document_detail/2780068.html) operation.
   * 
   * @example
   * 101
   */
  projectId?: number;
  /**
   * @remarks
   * The resource group used when the data quality scan runs.
   */
  runtimeResource?: GetDataQualityScanResponseBodyDataQualityScanRuntimeResource;
  /**
   * @remarks
   * The spec code of the data quality scan. For more information, see [Data quality spec configuration](https://help.aliyun.com/document_detail/2963394.html).
   * 
   * @example
   * {
   *     "datasets": [
   *         {
   *             "type": "Table",
   *             "dataSource": {
   *                 "name": "odps_first",
   *                 "envType": "Prod"
   *             },
   *             "tables": [
   *                 "ods_d_user_info"
   *             ],
   *             "filter": "pt = $[yyyymmdd-1]"
   *         }
   *     ],
   *     "rules": [
   *         {
   *             "assertion": "row_count > 0"
   *         }, {
   *             "templateId": "SYSTEM:field:null_value:fixed",
   *             "pass": "when = 0",
   *             "name": "The id cannot be empty.",
   *             "severity": "High",
   *              "identity": "a-customized-data-quality-rule-uuid"
   *         }
   *     ]
   * }
   */
  spec?: string;
  /**
   * @remarks
   * The trigger configuration of the data quality scan.
   */
  trigger?: GetDataQualityScanResponseBodyDataQualityScanTrigger;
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
      spec: 'Spec',
      trigger: 'Trigger',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeResource: GetDataQualityScanResponseBodyDataQualityScanComputeResource,
      createTime: 'number',
      createUser: 'string',
      description: 'string',
      hooks: { 'type': 'array', 'itemType': GetDataQualityScanResponseBodyDataQualityScanHooks },
      id: 'number',
      modifyTime: 'number',
      modifyUser: 'string',
      name: 'string',
      owner: 'string',
      parameters: { 'type': 'array', 'itemType': GetDataQualityScanResponseBodyDataQualityScanParameters },
      projectId: 'number',
      runtimeResource: GetDataQualityScanResponseBodyDataQualityScanRuntimeResource,
      spec: 'string',
      trigger: GetDataQualityScanResponseBodyDataQualityScanTrigger,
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

export class GetDataQualityScanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the data quality scan.
   */
  dataQualityScan?: GetDataQualityScanResponseBodyDataQualityScan;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 204EAF68-CCE3-5112-8DA0-E7A60F02XXXX
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataQualityScan: 'DataQualityScan',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityScan: GetDataQualityScanResponseBodyDataQualityScan,
      requestId: 'string',
    };
  }

  validate() {
    if(this.dataQualityScan && typeof (this.dataQualityScan as any).validate === 'function') {
      (this.dataQualityScan as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

