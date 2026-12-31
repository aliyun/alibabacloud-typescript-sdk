// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePipelineIncrementallyRequestContext extends $dara.Model {
  /**
   * @remarks
   * The current operation environment. Valid values: DEV: the development environment. PROD: the production environment.
   * 
   * This parameter is required.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The ID of the project to which the task to be operated belongs. Workflows are supported only in BASIC projects.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyRequestUpdateCommandNodeInfo extends $dara.Model {
  /**
   * @remarks
   * The existing directory path to which the task is to be moved, such as /orders. If this parameter is not passed, the original directory is retained. You cannot pass an empty string. When you only move the task, specify a task identifier and Directory in NodeInfo. You can rename the task, modify the configuration, or submit the task at the same time. The system saves or submits the changes first, and then moves the task after the save or submission succeeds. If the move fails, the saved or submitted changes are not rolled back.
   * 
   * @example
   * /orders
   */
  directory?: string;
  /**
   * @remarks
   * The file ID corresponding to the task. This parameter is mutually exclusive with the other two task identifiers. Pass only one of the three.
   * 
   * @example
   * 23456
   */
  fileId?: number;
  /**
   * @remarks
   * The scheduling node ID corresponding to the task. This parameter is mutually exclusive with the other two task identifiers. Pass only one of the three.
   * 
   * @example
   * n_12345
   */
  nodeId?: string;
  /**
   * @remarks
   * The new name of the task. Omit this parameter if you do not change the name. You cannot pass an empty string.
   * 
   * @example
   * orders_daily
   */
  nodeName?: string;
  /**
   * @remarks
   * The pipeline ID of the task. This parameter is mutually exclusive with the other two task identifiers. Pass only one of the three.
   * 
   * @example
   * 12345
   */
  pipelineId?: number;
  static names(): { [key: string]: string } {
    return {
      directory: 'Directory',
      fileId: 'FileId',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      pipelineId: 'PipelineId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directory: 'string',
      fileId: 'number',
      nodeId: 'string',
      nodeName: 'string',
      pipelineId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfigHops extends $dara.Model {
  /**
   * @remarks
   * Used only for conditional distribution components. Enter true for the hop taken when the condition is met, and false for the hop taken when the condition is not met. This parameter can be omitted for workflows.
   * 
   * @example
   * true
   */
  sendTo?: boolean;
  /**
   * @remarks
   * The start point of the hop. Enter the StepName of the upstream step.
   * 
   * @example
   * read_orders
   */
  source?: string;
  /**
   * @remarks
   * The end point of the hop. Enter the StepName of the downstream step.
   * 
   * @example
   * write_orders
   */
  target?: string;
  static names(): { [key: string]: string } {
    return {
      sendTo: 'SendTo',
      source: 'Source',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sendTo: 'boolean',
      source: 'string',
      target: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfigSteps extends $dara.Model {
  /**
   * @remarks
   * The data distribution method when there are multiple downstream nodes. Valid values: true: distributes data in turn. false: sends all data to each downstream node. For example, if 100 data records are distributed to two downstream nodes, the former method sends 50 records to each node, and the latter method sends 100 records to each node. Default value: true. This parameter can be omitted for workflows.
   * 
   * @example
   * true
   */
  isDistribute?: boolean;
  /**
   * @remarks
   * The plugin identifier of the component or operator, which is obtained from com.alibaba.dataphin.pipeline.common.facade.openapi.model.plugin.OABasePluginConfig#stepKey(). For example, for MySQL input, enter mysqlinput and set StepType to input. For traditional and simplified Chinese conversion, enter chinese_conversion and set StepType to text.
   * 
   * @example
   * mysqlinput
   */
  key?: string;
  /**
   * @remarks
   * The complete configuration corresponding to Key, in the format of a JSON object string. For Java, refer to the specific subclass of com.alibaba.dataphin.pipeline.common.facade.openapi.model.plugin.OABasePluginConfig, and call toJsonString() after filling in the configuration. For MySQL input, use com.alibaba.dataphin.pipeline.common.facade.openapi.model.plugin.input.OAMysqlInputConfig, and fill in fields such as dsId, tables, and column based on the actual data source. For workflow operators, refer to the corresponding subclass of com.alibaba.dataphin.pipeline.common.facade.openapi.model.plugin.unstructured.BaseOAUnstructuredNeuronConfig.
   * 
   * @example
   * {"column":[{"name":"id","type":"BIGINT"}],"dataSourceCategory":"DATA_SOURCE","dsId":"123","multiTable":false,"prefix":"orders","tables":["orders"],"timeZoneFrom":"datasource"}
   */
  pluginConfig?: string;
  /**
   * @remarks
   * The name of the step. The name must be unique in the current task regardless of case. The Source and Target of hops both reference the name here.
   * 
   * @example
   * read_orders
   */
  stepName?: string;
  /**
   * @remarks
   * The type of the step, which is obtained from com.alibaba.dataphin.pipeline.common.facade.openapi.model.plugin.OABasePluginConfig#stepType(). Valid values: input: input. output: output. transform: transformation. process: flow control. For workflows, fill in the value based on the operator type. For example, text indicates text and image indicates image. For optional types, refer to com.alibaba.dataphin.pipeline.common.facade.openapi.model.OAStepConfig.OAStepType.
   * 
   * @example
   * input
   */
  stepType?: string;
  static names(): { [key: string]: string } {
    return {
      isDistribute: 'IsDistribute',
      key: 'Key',
      pluginConfig: 'PluginConfig',
      stepName: 'StepName',
      stepType: 'StepType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isDistribute: 'boolean',
      key: 'string',
      pluginConfig: 'string',
      stepName: 'string',
      stepType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfig extends $dara.Model {
  /**
   * @remarks
   * The complete list of directed hops. For the structure, refer to com.alibaba.dataphin.pipeline.common.facade.openapi.model.OAHopConfig. Pass an empty array if there are no hops. Each hop must reference two different steps in the current Steps. Hops in the same direction cannot be duplicated.
   */
  hops?: UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfigHops[];
  /**
   * @remarks
   * The complete list of steps, which must contain at least one step. Provide StepName, StepType, Key, and PluginConfig for each step. For Java, refer to com.alibaba.dataphin.pipeline.common.facade.openapi.model.OAStepConfig. Call the pluginConfig(OABasePluginConfig) method of its constructor to generate the last three items from the same configuration object.
   */
  steps?: UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfigSteps[];
  static names(): { [key: string]: string } {
    return {
      hops: 'Hops',
      steps: 'Steps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hops: { 'type': 'array', 'itemType': UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfigHops },
      steps: { 'type': 'array', 'itemType': UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfigSteps },
    };
  }

  validate() {
    if(Array.isArray(this.hops)) {
      $dara.Model.validateArray(this.hops);
    }
    if(Array.isArray(this.steps)) {
      $dara.Model.validateArray(this.steps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyRequestUpdateCommand extends $dara.Model {
  /**
   * @remarks
   * The description of the current submission. Fill in this parameter when you submit the task.
   * 
   * @example
   * Adjust the daily scheduling time to 04:00
   */
  comment?: string;
  /**
   * @remarks
   * The current configuration mode of the task. Valid values: PIPELINE: graph mode. JSON: script mode. This parameter is used only for validation and cannot be used to switch modes.
   * 
   * @example
   * PIPELINE
   */
  mode?: string;
  /**
   * @remarks
   * Used to locate the task and modify basic information. You must and can only specify one of PipelineId, FileId, and NodeId. You can specify NodeName and Directory at the same time. The Java parameter model is com.alibaba.dataphin.pipeline.common.facade.openapi.model.OANodeIncrementallyInfo.
   * 
   * This parameter is required.
   */
  nodeInfo?: UpdatePipelineIncrementallyRequestUpdateCommandNodeInfo;
  /**
   * @remarks
   * The complete configuration in graph mode. If this parameter is not passed or both steps and hops are empty, the original graph is retained. As long as steps or hops are provided, the entire graph is replaced. Provide all the steps and hops that you want to retain. The Java model is com.alibaba.dataphin.pipeline.common.facade.openapi.model.OAPipelineConfig.
   */
  pipelineConfig?: UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfig;
  /**
   * @remarks
   * Applies only to integration pipelines in script mode. For workflows, use PipelineConfig. The complete JSON script string in script mode. It must contain the steps and order.hops arrays. After it is passed, it replaces the original script. You cannot pass a non-empty PipelineConfig at the same time.
   * 
   * @example
   * {"steps":[{"name":"read_orders","category":"reader","stepType":"mysql","parameter":{"table":"orders","column":["id"]}},{"name":"write_orders","category":"writer","stepType":"mysql","parameter":{"table":"orders_copy","column":["id"]}}],"order":{"hops":[{"from":"read_orders","to":"write_orders"}]}}
   */
  pipelineJson?: string;
  /**
   * @remarks
   * Used only to validate the task type. The value must be the same as that of the original task. If this parameter is not passed, the original type is used. Valid values: 0: offline integration. 14, 15, and 16: offline, real-time, and online workflows, respectively.
   * 
   * @example
   * 0
   */
  pipelineType?: number;
  /**
   * @remarks
   * The JSON object string of the scheduling configuration. Internal key names use lower camel case. For Java, refer to com.alibaba.dataphin.pipeline.common.facade.openapi.model.OAScheduleConfig. Use incrementalBuilder() to set only the items to be changed, and then call build().toJsonString(). A regular builder() may bring in default values. Nested objects are merged by key, arrays are replaced as a whole, and null does not clear the original values. Omit this parameter if you do not need to modify the scheduling. An empty object or an object containing only null causes an error. Within the same cycle, you can modify only the cronExpression. When switching cycles, you must specify both scheduleIntervalType and the matching cronExpression. For field combinations, see the operation description.
   * 
   * @example
   * {"cronExpression":"0 0 4 * * ?"}
   */
  scheduleConfig?: string;
  /**
   * @remarks
   * The JSON object string of the runtime settings. For Java, refer to com.alibaba.dataphin.pipeline.common.facade.openapi.model.OAPipelineSetting. speed.concurrent is the concurrency. requiredResource.cpus and requiredResource.memoryInMb are the number of CPU cores and the memory size in MB, respectively. errorLimit.record is the threshold for the number of error records. sqlTimeout and noFlowTimeout are the SQL timeout and no-flow timeout in minutes, respectively. timeZone is the runtime time zone. Objects are recursively merged by key, arrays are replaced as a whole, and null is ignored. Serialize only the keys to be modified. The complete model may bring in default values.
   * 
   * @example
   * {"speed":{"concurrent":5}}
   */
  settings?: string;
  /**
   * @remarks
   * Specifies whether to submit the task. If this parameter is omitted or set to false, configuration changes only save the draft, and pure directory changes only move the task. If this parameter is set to true, the system validates and submits the draft first, and then performs the directory move in the current request. For dual-environment projects, you must still publish the task separately.
   * 
   * @example
   * false
   */
  submit?: boolean;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      mode: 'Mode',
      nodeInfo: 'NodeInfo',
      pipelineConfig: 'PipelineConfig',
      pipelineJson: 'PipelineJson',
      pipelineType: 'PipelineType',
      scheduleConfig: 'ScheduleConfig',
      settings: 'Settings',
      submit: 'Submit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      mode: 'string',
      nodeInfo: UpdatePipelineIncrementallyRequestUpdateCommandNodeInfo,
      pipelineConfig: UpdatePipelineIncrementallyRequestUpdateCommandPipelineConfig,
      pipelineJson: 'string',
      pipelineType: 'number',
      scheduleConfig: 'string',
      settings: 'string',
      submit: 'boolean',
    };
  }

  validate() {
    if(this.nodeInfo && typeof (this.nodeInfo as any).validate === 'function') {
      (this.nodeInfo as any).validate();
    }
    if(this.pipelineConfig && typeof (this.pipelineConfig as any).validate === 'function') {
      (this.pipelineConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyRequest extends $dara.Model {
  /**
   * @remarks
   * The request context information.
   * 
   * This parameter is required.
   */
  context?: UpdatePipelineIncrementallyRequestContext;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the user who performs the operation.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Specifies the existing task and the content to be updated. Provide at least one actual change. Configurations that are not passed retain their original values.
   * 
   * This parameter is required.
   */
  updateCommand?: UpdatePipelineIncrementallyRequestUpdateCommand;
  static names(): { [key: string]: string } {
    return {
      context: 'Context',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      updateCommand: 'UpdateCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: UpdatePipelineIncrementallyRequestContext,
      opTenantId: 'number',
      opUserId: 'string',
      updateCommand: UpdatePipelineIncrementallyRequestUpdateCommand,
    };
  }

  validate() {
    if(this.context && typeof (this.context as any).validate === 'function') {
      (this.context as any).validate();
    }
    if(this.updateCommand && typeof (this.updateCommand as any).validate === 'function') {
      (this.updateCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

