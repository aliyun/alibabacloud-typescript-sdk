// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFileResponseBodyDataFile extends $dara.Model {
  /**
   * @remarks
   * The advanced settings of the node.
   * 
   * This parameter corresponds to the Advanced Settings section in the right-side navigation bar of the editing page for an EMR data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * > Advanced parameters are not supported for EMR Shell nodes.
   * 
   * For more information about the advanced metric description for different EMR nodes, see [Develop EMR nodes](https://help.aliyun.com/document_detail/473077.html).
   * 
   * @example
   * {\"priority\":\"1\",\"ENABLE_SPARKSQL_JDBC\":false,\"FLOW_SKIP_SQL_ANALYZE\":false,\"queue\":\"default\"}
   */
  advancedSettings?: string;
  /**
   * @remarks
   * Indicates whether the automatic parsing feature is enabled for the file. Valid values:
   * - true: The system automatically parses the code in the file.
   * - false: The system does not automatically parse the code in the file.
   * 
   * This parameter corresponds to the Code Parsing setting when you select Same Cycle for Scheduling Dependencies in the Scheduling Configuration section of a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * true
   */
  autoParsing?: boolean;
  /**
   * @remarks
   * **[Deprecated]** The ID of the workflow to which the file belongs. Use the BusinessId parameter instead.
   * 
   * @example
   * 1000001
   * 
   * @deprecated
   */
  bizId?: number;
  /**
   * @remarks
   * The ID of the workflow to which the file belongs.
   * 
   * @example
   * 1000001
   */
  businessId?: number;
  /**
   * @remarks
   * The current commit status of the file. A value of 0 indicates that the latest code is not committed. A value of 1 indicates that the latest code is committed.
   * 
   * @example
   * 0
   */
  commitStatus?: number;
  /**
   * @remarks
   * The name of the data source used when the node corresponding to the file is executed.
   * 
   * @example
   * odps_source
   */
  connectionName?: string;
  /**
   * @remarks
   * The code in the file.
   * 
   * @example
   * SHOW TABLES;
   */
  content?: string;
  /**
   * @remarks
   * The timestamp when the file was created. Unit: milliseconds.
   * 
   * @example
   * 1593879116000
   */
  createTime?: number;
  /**
   * @remarks
   * The Alibaba Cloud user ID of the user who created the file.
   * 
   * @example
   * 424732****
   */
  createUser?: string;
  /**
   * @remarks
   * The latest committed version number of the file.
   * 
   * @example
   * 3
   */
  currentVersion?: number;
  /**
   * @remarks
   * The deletion status of the file. Valid values:
   * - NORMAL: Not deleted.
   * - RECYCLE_BIN: In the recycle bin.
   * - DELETED: Deleted.
   * 
   * @example
   * RECYCLE
   */
  deletedStatus?: string;
  /**
   * @remarks
   * The description of the file.
   * 
   * @example
   * My first DataWorks file
   */
  fileDescription?: string;
  /**
   * @remarks
   * The ID of the folder to which the file belongs.
   * 
   * @example
   * 2735c2****
   */
  fileFolderId?: string;
  /**
   * @remarks
   * The ID of the file.
   * 
   * @example
   * 100000001
   */
  fileId?: number;
  /**
   * @remarks
   * The name of the file.
   * 
   * @example
   * ods_user_info_d
   */
  fileName?: string;
  /**
   * @remarks
   * The code type of the file. Different file types use different code. For more information, see [DataWorks node types](https://help.aliyun.com/document_detail/600169.html).
   * 
   * @example
   * 10
   */
  fileType?: number;
  /**
   * @remarks
   * Indicates whether the resource file needs to be uploaded to MaxCompute.
   * This parameter is required only when the file is a MaxCompute resource file.
   * 
   * @example
   * true
   */
  isMaxCompute?: boolean;
  /**
   * @remarks
   * The timestamp when the file was last edited. Unit: milliseconds.
   * 
   * @example
   * 1593879116000
   */
  lastEditTime?: number;
  /**
   * @remarks
   * The Alibaba Cloud user ID of the user who last edited the file.
   * 
   * @example
   * 424732****
   */
  lastEditUser?: string;
  /**
   * @remarks
   * The ID of the scheduling node generated in the scheduling system after the file is committed.
   * 
   * @example
   * 300001
   */
  nodeId?: number;
  /**
   * @remarks
   * The Alibaba Cloud user ID of the file owner.
   * 
   * @example
   * 7775674356****
   */
  owner?: string;
  /**
   * @remarks
   * The ID of the combo node file to which the current file belongs, if the current file is an internal file of a combo node.
   * 
   * @example
   * -1
   */
  parentId?: number;
  /**
   * @remarks
   * The functional module to which the file belongs. Valid values:
   * - NORMAL: Data development.
   * - MANUAL: Manually triggered node.
   * - MANUAL_BIZ: Manually triggered workflow.
   * - SKIP: Dry-run scheduling in data development.
   * - ADHOCQUERY: Ad hoc query.
   * - COMPONENT: Component management.
   * 
   * @example
   * NORMAL
   */
  useType?: string;
  static names(): { [key: string]: string } {
    return {
      advancedSettings: 'AdvancedSettings',
      autoParsing: 'AutoParsing',
      bizId: 'BizId',
      businessId: 'BusinessId',
      commitStatus: 'CommitStatus',
      connectionName: 'ConnectionName',
      content: 'Content',
      createTime: 'CreateTime',
      createUser: 'CreateUser',
      currentVersion: 'CurrentVersion',
      deletedStatus: 'DeletedStatus',
      fileDescription: 'FileDescription',
      fileFolderId: 'FileFolderId',
      fileId: 'FileId',
      fileName: 'FileName',
      fileType: 'FileType',
      isMaxCompute: 'IsMaxCompute',
      lastEditTime: 'LastEditTime',
      lastEditUser: 'LastEditUser',
      nodeId: 'NodeId',
      owner: 'Owner',
      parentId: 'ParentId',
      useType: 'UseType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedSettings: 'string',
      autoParsing: 'boolean',
      bizId: 'number',
      businessId: 'number',
      commitStatus: 'number',
      connectionName: 'string',
      content: 'string',
      createTime: 'number',
      createUser: 'string',
      currentVersion: 'number',
      deletedStatus: 'string',
      fileDescription: 'string',
      fileFolderId: 'string',
      fileId: 'number',
      fileName: 'string',
      fileType: 'number',
      isMaxCompute: 'boolean',
      lastEditTime: 'number',
      lastEditUser: 'string',
      nodeId: 'number',
      owner: 'string',
      parentId: 'number',
      useType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBodyDataNodeConfigurationInputList extends $dara.Model {
  /**
   * @remarks
   * The output name of the upstream file on which the file depends.
   * 
   * This parameter corresponds to the Parent Node Output Name setting when you select Same Cycle for Scheduling Dependencies of a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * project.001_out
   */
  input?: string;
  /**
   * @remarks
   * The method used to configure the dependencies of the file. Valid values:
   * - MANUAL: Manual configuration.
   * - AUTO: Automatic parsing.
   * 
   * @example
   * MANUAL
   */
  parseType?: string;
  static names(): { [key: string]: string } {
    return {
      input: 'Input',
      parseType: 'ParseType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: 'string',
      parseType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBodyDataNodeConfigurationInputParameters extends $dara.Model {
  /**
   * @remarks
   * The name of the input parameter in the node context. You can reference this parameter in the code by using the ${...} format.
   * 
   * This parameter corresponds to the Parameter Name setting in the Input Parameters of Current Node section of the Node Context tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * input
   */
  parameterName?: string;
  /**
   * @remarks
   * The value source of the input parameter in the node context.
   * 
   * This parameter corresponds to the Value Source setting in the Input Parameters of Current Node section of the Node Context tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * project_001.parent_node:outputs
   */
  valueSource?: string;
  static names(): { [key: string]: string } {
    return {
      parameterName: 'ParameterName',
      valueSource: 'ValueSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameterName: 'string',
      valueSource: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBodyDataNodeConfigurationOutputList extends $dara.Model {
  /**
   * @remarks
   * The output name of the file.
   * 
   * This parameter corresponds to the value in the Output Name of Current Node column when you select Same Cycle for Scheduling Dependencies of a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * dw_project.002_out
   */
  output?: string;
  /**
   * @remarks
   * The output value of the file.
   * 
   * This parameter corresponds to the value in the Output Table of Current Node column when you select Same Cycle for Scheduling Dependencies of a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * ods_user_info_d
   */
  refTableName?: string;
  static names(): { [key: string]: string } {
    return {
      output: 'Output',
      refTableName: 'RefTableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      output: 'string',
      refTableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBodyDataNodeConfigurationOutputParameters extends $dara.Model {
  /**
   * @remarks
   * The description of the output parameter in the node context.
   * 
   * @example
   * It\"s a context output parameter.
   */
  description?: string;
  /**
   * @remarks
   * The name of the output parameter in the node context.
   * 
   * This parameter corresponds to the Parameter Name setting in the Output Parameters of Current Node section of the Node Context tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * output
   */
  parameterName?: string;
  /**
   * @remarks
   * The type of the expression for the output parameter in the node context. Valid values:
   * - 1: Constant.
   * - 2: Variable.
   * - 3: Pass-through variable of a parameter node.
   * 
   * This parameter corresponds to the Type setting in the Output Parameters of Current Node section of the Node Context tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 1
   */
  type?: string;
  /**
   * @remarks
   * The expression of the output parameter in the node context.
   * 
   * This parameter corresponds to the Value setting in the Output Parameters of Current Node section of the Node Context tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * ${bizdate}
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      parameterName: 'ParameterName',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      parameterName: 'string',
      type: 'string',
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

export class GetFileResponseBodyDataNodeConfiguration extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the scheduling configurations take effect immediately after the node is published.
   * 
   * @example
   * true
   */
  applyScheduleImmediately?: string;
  /**
   * @remarks
   * The interval between automatic reruns after an error occurs. Unit: milliseconds.
   * 
   * This parameter corresponds to the Rerun Interval setting in the Auto Rerun upon Error section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * The time unit for the Rerun Interval setting in the console is minutes. Convert the time unit when you call the operation.
   * 
   * @example
   * 120000
   */
  autoRerunIntervalMillis?: number;
  /**
   * @remarks
   * The number of automatic reruns after an error occurs.
   * 
   * @example
   * 3
   */
  autoRerunTimes?: number;
  /**
   * @remarks
   * The cron expression for the timed scheduling of the file.
   * 
   * @example
   * 00 05 00 * * ?
   */
  cronExpress?: string;
  /**
   * @remarks
   * The type of the scheduling cycle. Valid values: NOT_DAY (minute and hour) and DAY (day, week, and month).
   * 
   * This parameter corresponds to the Scheduling Cycle setting in the Schedule section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * DAY
   */
  cycleType?: string;
  /**
   * @remarks
   * When the parameter settings for DependentType are USER_DEFINE, this parameter is used to specify the Settings for the node IDs on which the current file depends. Separate multiple node IDs with commas (,).
   * 
   * This parameter corresponds to the configuration when you select the previous epoch for Scheduling Dependencies and then select Other Nodes for the dependent item of a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 5,10,15,20
   */
  dependentNodeIdList?: string;
  /**
   * @remarks
   * The dependency on the previous cycle. Valid values:
   * - SELF: The node depends on itself.
   * - CHILD: The node depends on its level-1 child nodes.
   * - USER_DEFINE: The node depends on other nodes.
   * - NONE: The node does not depend on the previous cycle.
   * 
   * @example
   * USER_DEFINE
   */
  dependentType?: string;
  /**
   * @remarks
   * The timestamp when automatic scheduling stops. Unit: milliseconds.
   * 
   * This parameter corresponds to the end time in the Effective Date setting in the Schedule section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 4155787800000
   */
  endEffectDate?: number;
  /**
   * @remarks
   * Indicates whether to skip the dry-run property of upstream nodes in the previous cycle.
   * 
   * @example
   * true
   */
  ignoreParentSkipRunningProperty?: string;
  /**
   * @remarks
   * The ID of the custom image.
   * 
   * @example
   * m-bp1h4b5a8ogkbll2f3tr
   */
  imageId?: string;
  /**
   * @remarks
   * The output information of the upstream files on which the file depends.
   */
  inputList?: GetFileResponseBodyDataNodeConfigurationInputList[];
  /**
   * @remarks
   * The returned result.
   */
  inputParameters?: GetFileResponseBodyDataNodeConfigurationInputParameters[];
  /**
   * @remarks
   * The output information of the file.
   */
  outputList?: GetFileResponseBodyDataNodeConfigurationOutputList[];
  /**
   * @remarks
   * The returned result.
   */
  outputParameters?: GetFileResponseBodyDataNodeConfigurationOutputParameters[];
  /**
   * @remarks
   * The scheduling parameters.
   * 
   * This parameter corresponds to the Parameters section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console). For more information, see [Configure scheduling parameters](https://help.aliyun.com/document_detail/137548.html).
   * 
   * @example
   * a=x b=y
   */
  paraValue?: string;
  /**
   * @remarks
   * The rerun policy. Valid values:
   * - ALL_ALLOWED: The node can be rerun after it succeeds or fails.
   * - FAILURE_ALLOWED: The node cannot be rerun after it succeeds, but can be rerun after it fails.
   * - ALL_DENIED: The node cannot be rerun regardless of whether it succeeds or fails.
   * 
   * This parameter corresponds to the Rerun parameter in the Schedule section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * ALL_ALLOWED
   */
  rerunMode?: string;
  /**
   * @remarks
   * The resource group used when the node is executed after the file is published as a node. You can call the [ListResourceGroups](https://help.aliyun.com/document_detail/173913.html) operation to query the available resource groups in the workspace.
   * 
   * @example
   * 375827434852437
   */
  resourceGroupId?: number;
  /**
   * @remarks
   * The scheduling type. Valid values:
   * - NORMAL: Regular scheduling node.
   * - MANUAL: Manually triggered node. It is not triggered by routine scheduling and corresponds to a node in a manually triggered workflow.
   * - PAUSE: Paused node.
   * - SKIP: Dry-run node. It is triggered by routine scheduling, but its status is directly set to successful when the scheduling is started.
   * 
   * @example
   * NORMAL
   */
  schedulerType?: string;
  /**
   * @remarks
   * The timestamp when automatic scheduling starts. Unit: milliseconds.
   * 
   * This parameter corresponds to the start time in the Effective Date setting in the Schedule section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 936923400000
   */
  startEffectDate?: number;
  /**
   * @remarks
   * Indicates whether the node starts immediately after it is published.
   * 
   * This parameter corresponds to the Startup Method setting in the Schedule section of the Configuration tab for an EMR Spark Streaming or EMR Streaming SQL data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * true
   */
  startImmediately?: boolean;
  /**
   * @remarks
   * Indicates whether scheduling is paused. Valid values:
   * - true: Scheduling is paused.
   * - false: Scheduling is not paused.
   * 
   * This parameter corresponds to the Pause Scheduling setting in the Schedule section of the Scheduling Configuration tab for a data development node in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * false
   */
  stop?: boolean;
  /**
   * @remarks
   * The timeout definition in the scheduling configurations.
   * 
   * @example
   * 1
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      applyScheduleImmediately: 'ApplyScheduleImmediately',
      autoRerunIntervalMillis: 'AutoRerunIntervalMillis',
      autoRerunTimes: 'AutoRerunTimes',
      cronExpress: 'CronExpress',
      cycleType: 'CycleType',
      dependentNodeIdList: 'DependentNodeIdList',
      dependentType: 'DependentType',
      endEffectDate: 'EndEffectDate',
      ignoreParentSkipRunningProperty: 'IgnoreParentSkipRunningProperty',
      imageId: 'ImageId',
      inputList: 'InputList',
      inputParameters: 'InputParameters',
      outputList: 'OutputList',
      outputParameters: 'OutputParameters',
      paraValue: 'ParaValue',
      rerunMode: 'RerunMode',
      resourceGroupId: 'ResourceGroupId',
      schedulerType: 'SchedulerType',
      startEffectDate: 'StartEffectDate',
      startImmediately: 'StartImmediately',
      stop: 'Stop',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyScheduleImmediately: 'string',
      autoRerunIntervalMillis: 'number',
      autoRerunTimes: 'number',
      cronExpress: 'string',
      cycleType: 'string',
      dependentNodeIdList: 'string',
      dependentType: 'string',
      endEffectDate: 'number',
      ignoreParentSkipRunningProperty: 'string',
      imageId: 'string',
      inputList: { 'type': 'array', 'itemType': GetFileResponseBodyDataNodeConfigurationInputList },
      inputParameters: { 'type': 'array', 'itemType': GetFileResponseBodyDataNodeConfigurationInputParameters },
      outputList: { 'type': 'array', 'itemType': GetFileResponseBodyDataNodeConfigurationOutputList },
      outputParameters: { 'type': 'array', 'itemType': GetFileResponseBodyDataNodeConfigurationOutputParameters },
      paraValue: 'string',
      rerunMode: 'string',
      resourceGroupId: 'number',
      schedulerType: 'string',
      startEffectDate: 'number',
      startImmediately: 'boolean',
      stop: 'boolean',
      timeout: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.inputList)) {
      $dara.Model.validateArray(this.inputList);
    }
    if(Array.isArray(this.inputParameters)) {
      $dara.Model.validateArray(this.inputParameters);
    }
    if(Array.isArray(this.outputList)) {
      $dara.Model.validateArray(this.outputList);
    }
    if(Array.isArray(this.outputParameters)) {
      $dara.Model.validateArray(this.outputParameters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBodyDataResourceDownloadLink extends $dara.Model {
  /**
   * @remarks
   * The link to the resource download URL.
   * 
   * @example
   * http://xx
   */
  downloadLink?: string;
  static names(): { [key: string]: string } {
    return {
      downloadLink: 'downloadLink',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadLink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The basic information about the file.
   */
  file?: GetFileResponseBodyDataFile;
  /**
   * @remarks
   * The scheduling configurations of the file.
   */
  nodeConfiguration?: GetFileResponseBodyDataNodeConfiguration;
  /**
   * @remarks
   * The resource download URL.
   */
  resourceDownloadLink?: GetFileResponseBodyDataResourceDownloadLink;
  static names(): { [key: string]: string } {
    return {
      file: 'File',
      nodeConfiguration: 'NodeConfiguration',
      resourceDownloadLink: 'ResourceDownloadLink',
    };
  }

  static types(): { [key: string]: any } {
    return {
      file: GetFileResponseBodyDataFile,
      nodeConfiguration: GetFileResponseBodyDataNodeConfiguration,
      resourceDownloadLink: GetFileResponseBodyDataResourceDownloadLink,
    };
  }

  validate() {
    if(this.file && typeof (this.file as any).validate === 'function') {
      (this.file as any).validate();
    }
    if(this.nodeConfiguration && typeof (this.nodeConfiguration as any).validate === 'function') {
      (this.nodeConfiguration as any).validate();
    }
    if(this.resourceDownloadLink && typeof (this.resourceDownloadLink as any).validate === 'function') {
      (this.resourceDownloadLink as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the file.
   */
  data?: GetFileResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Invalid.Tenant.ConnectionNotExists
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The connection does not exist.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request ID. You can use the ID to troubleshoot issues.
   * 
   * @example
   * 0000-ABCD-EFG****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. Valid values:
   * - true: The call was successful.
   * - false: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetFileResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      success: 'boolean',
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

