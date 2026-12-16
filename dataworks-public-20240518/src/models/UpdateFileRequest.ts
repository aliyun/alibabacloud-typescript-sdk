// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateFileRequest extends $dara.Model {
  /**
   * @remarks
   * The advanced settings of the task.
   * 
   * This parameter corresponds to the Advanced Settings in the right-side navigation pane of the edit page for EMR Spark Streaming and EMR Streaming SQL data development tasks in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * Currently, only EMR Spark Streaming and EMR Streaming SQL tasks support this parameter, and the value must be in JSON format.
   * 
   * @example
   * {"queue":"default","SPARK_CONF":"--conf spark.driver.memory=2g"}
   */
  advancedSettings?: string;
  /**
   * @remarks
   * Specifies whether the scheduling configuration takes effect immediately after the file is published.
   * 
   * @example
   * true
   */
  applyScheduleImmediately?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the automatic parsing feature for the file. Valid values:
   * - true: The file automatically parses the code.
   * - false: The file does not automatically parse the code.
   * 
   * This parameter corresponds to the Code Parsing setting in Schedule Configuration > Scheduling Dependencies for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * true
   */
  autoParsing?: boolean;
  /**
   * @remarks
   * The interval for automatic reruns after a failure, in milliseconds. The maximum value is 1800000 (30 minutes).
   * 
   * This parameter corresponds to the Rerun Interval setting in Schedule Configuration > Time Attributes > Automatic Rerun after Failure for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console). The rerun interval in the console is measured in minutes. Convert the time unit when you call this operation.
   * 
   * @example
   * 120000
   */
  autoRerunIntervalMillis?: number;
  /**
   * @remarks
   * The number of automatic reruns after the file fails.
   * 
   * @example
   * 3
   */
  autoRerunTimes?: number;
  /**
   * @remarks
   * The identifier of the data source used when the task corresponding to the file is executed. You can call the [ListDataSources](https://help.aliyun.com/document_detail/211431.html) operation to obtain the list of available data sources.
   * 
   * @example
   * odps_source
   */
  connectionName?: string;
  /**
   * @remarks
   * The code content of the file. The code format varies based on the file type (fileType). To view the specific code format, go to Operation Center, right-click a task of the corresponding type, and select View Code.
   * 
   * @example
   * SELECT "1";
   */
  content?: string;
  /**
   * @remarks
   * The cron expression for periodic scheduling. This parameter corresponds to the Cron Expression setting in Schedule Configuration > Time Properties > Cron Expression for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console). After you configure the scheduling cycle and timed scheduling time, DataWorks automatically generates the corresponding cron expression.
   * 
   * Examples:
   * 
   * - Timed scheduling at 05:30 every day: `00 30 05 * * ?`.
   * 
   * - Timed scheduling at the 15th minute of every hour: `00 15 * * * ?`.
   * 
   * - Timed scheduling every 10 minutes: `00 00/10 * * * ?`.
   * 
   * - Timed scheduling every 10 minutes from 08:00 to 17:00 every day: `00 00-59/10 8-23 * * * ?`.
   * 
   * - Automatic scheduling at 00:20 on the 1st day of every month: `00 20 00 1 * ?`.
   * 
   * - Scheduling every 3 months starting from 00:10 on January 1: `00 10 00 1 1-12/3 ?`.
   * 
   * - Automatic scheduling at 00:05 every Tuesday and Friday: `00 05 00 * * 2,5`.
   * 
   * Due to the rules of the DataWorks scheduling system, the cron expression has the following limits:
   * 
   * - The minimum scheduling interval is 5 minutes.
   * 
   * - The earliest scheduling time of a day is 00:05.
   * 
   * @example
   * 00 00-59/5 1-23 * * ?
   */
  cronExpress?: string;
  /**
   * @remarks
   * The type of the scheduling cycle. Valid values: NOT_DAY (minute and hour) and DAY (day, week, and month).
   * 
   * This parameter corresponds to the Schedule Cycle setting in Schedule Configuration > Time Attributes > Schedule Cycle for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * NOT_DAY
   */
  cycleType?: string;
  /**
   * @remarks
   * The IDs of the nodes on which the current file depends. This parameter takes effect when the DependentType parameter is set to USER_DEFINE. Separate multiple node IDs with commas (,).
   * 
   * This parameter corresponds to the parameter settings when you configure Dependency to Cross-cycle Dependency (Previous Cycle) and select Other Nodes for the dependency item in Schedule Configuration > Scheduling Dependencies for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 5,10,15,20
   */
  dependentNodeIdList?: string;
  /**
   * @remarks
   * The dependency on the previous cycle. Valid values:
   * 
   * - SELF: Depends on the current node.
   * - CHILD: Depends on the child nodes at the first level.
   * - USER_DEFINE: Depends on other nodes.
   * - NONE: Does not depend on the previous cycle.
   * 
   * @example
   * USER_DEFINE
   */
  dependentType?: string;
  /**
   * @remarks
   * The timestamp in milliseconds when automatic scheduling stops.
   * 
   * This parameter corresponds to the end time in the Effective Date setting in Schedule Configuration > Time Attributes > Effective Date for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 4155787800000
   */
  endEffectDate?: number;
  /**
   * @remarks
   * The description of the file.
   * 
   * @example
   * Here is the file description
   */
  fileDescription?: string;
  /**
   * @remarks
   * The path of the file.
   * 
   * @example
   * Business_process/First_Business_Process/data_integration/Folder_1/Folder_2
   */
  fileFolderPath?: string;
  /**
   * @remarks
   * The ID of the file. You can call the [ListFiles](https://help.aliyun.com/document_detail/173942.html) operation to obtain the file ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 100000001
   */
  fileId?: number;
  /**
   * @remarks
   * The name of the file. You can change the file name by resetting the value of FileName. For example, you can call the [ListFiles](https://help.aliyun.com/document_detail/173942.html) operation to query the ID of a file in the destination directory, and then call the [UpdateFile](https://help.aliyun.com/document_detail/173951.html) operation. In the UpdateFile request, set the FileId parameter to the queried file ID and specify the FileName parameter to change the name of the file.
   * 
   * @example
   * ods_user_info_d
   */
  fileName?: string;
  /**
   * @remarks
   * This parameter corresponds to the Skip Dry-Run Property of Upstream Nodes setting when you set Dependency to Cross-cycle Dependency (Previous Cycle) and select Current Node or Child Nodes at First Level for the dependency item in Schedule Configuration > Scheduling Dependencies for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * true
   */
  ignoreParentSkipRunningProperty?: boolean;
  /**
   * @remarks
   * The ID of the custom image.
   * 
   * @example
   * m-uf6d7npxk1hhek8ng0cb
   */
  imageId?: string;
  /**
   * @remarks
   * The output names of the upstream files on which the current file depends. Separate multiple names with commas (,). This corresponds to Upstream Node Output Name in the scheduling dependencies of a data development task in the DataWorks console. This parameter is required when you create a batch synchronization task by using `CreateDISyncTask` or `UpdateFile`.
   * 
   * @example
   * project_root,project.file1,project.001_out
   */
  inputList?: string;
  /**
   * @remarks
   * The context input parameters of the node. The value is in JSON format. For the included fields, refer to the InputContextParameterList parameter structure in the response of the [GetFile](https://help.aliyun.com/document_detail/173954.html) operation.
   * 
   * This parameter corresponds to the Input Parameters of Current Node setting in Schedule Configuration > Node Context Parameters > Input Parameters of Current Node for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * [{"ValueSource": "project_001.first_node:bizdate_param","ParameterName": "bizdate_input"}]
   */
  inputParameters?: string;
  /**
   * @remarks
   * The output of the file.
   * 
   * This parameter corresponds to the Output Name of Current Node setting in Schedule Configuration > Scheduling Dependencies for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * dw_project.ods_user_info_d
   */
  outputList?: string;
  /**
   * @remarks
   * The context output parameters of the node. The value is in JSON format. For the included fields, refer to the OutputContextParameterList parameter structure in the response of the [GetFile](https://help.aliyun.com/document_detail/173954.html) operation.
   * 
   * This parameter corresponds to the Output Parameters of Current Node setting in Schedule Configuration > Node Context Parameters > Output Parameters of Current Node for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * [{"Type": 1,"Value": "${bizdate}","ParameterName": "bizdate_param"}]
   */
  outputParameters?: string;
  /**
   * @remarks
   * The user ID of the file owner.
   * 
   * @example
   * 18023848927592
   */
  owner?: string;
  /**
   * @remarks
   * The scheduling parameters.
   * 
   * This parameter corresponds to the Schedule Parameters setting in Schedule Configuration > Schedule Parameters for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console). For more information, see [Schedule parameters](https://help.aliyun.com/document_detail/137548.html).
   * 
   * @example
   * x=a y=b z=c
   */
  paraValue?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the [DataWorks console](https://workbench.data.aliyun.com/console) and go to the Workspace Management page to obtain the ID.
   * 
   * @example
   * 100001
   */
  projectId?: number;
  /**
   * @remarks
   * The name of the DataWorks workspace. You can log on to the [DataWorks console](https://workbench.data.aliyun.com/console) and go to the Workspace Configuration page to obtain the workspace name.
   * 
   * You must specify either this parameter or the ProjectId parameter to determine the DataWorks workspace for this API call.
   * 
   * @example
   * dw_project
   */
  projectIdentifier?: string;
  /**
   * @remarks
   * The rerun mode. Valid values:
   * 
   * - ALL_ALLOWED: The task can be rerun after it succeeds or fails.
   * - FAILURE_ALLOWED: The task cannot be rerun after it succeeds, but can be rerun after it fails.
   * - ALL_DENIED: The task cannot be rerun regardless of whether it succeeds or fails.
   * 
   * This parameter corresponds to the Rerun Mode setting in Schedule Configuration > Time Attributes > Rerun Mode for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * ALL_ALLOWED
   */
  rerunMode?: string;
  /**
   * @remarks
   * The resource group used when the task is executed after the file is published as a task. You can call the [ListResourceGroups](https://help.aliyun.com/document_detail/173913.html) operation to obtain the list of available resource groups in the workspace.
   * 
   * @example
   * default_group
   */
  resourceGroupIdentifier?: string;
  /**
   * @remarks
   * The scheduling type. Valid values:
   * 
   * - NORMAL: Normal scheduling task.
   * - MANUAL: Manual task. It is not scheduled on a daily basis and corresponds to a node in a manual workflow.
   * - PAUSE: Paused task.
   * - SKIP: Dry-run task. It is scheduled on a daily basis, but its status is directly set to successful when the scheduling is triggered.
   * 
   * @example
   * NORMAL
   */
  schedulerType?: string;
  /**
   * @remarks
   * The timestamp in milliseconds when automatic scheduling starts.
   * 
   * This parameter corresponds to the start time in the Effective Date setting in Schedule Configuration > Time Attributes > Effective Date for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * 936923400000
   */
  startEffectDate?: number;
  /**
   * @remarks
   * Specifies whether to start the task immediately after it is published. Valid values:
   * 
   * - true: Starts the task immediately after it is published.
   * - false: Does not start the task immediately after it is published.
   * 
   * This parameter corresponds to the Startup Method setting in Configuration > Time Attributes > Startup Method in the right-side navigation pane of the edit page for EMR Spark Streaming and EMR Streaming SQL data development tasks in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * true
   */
  startImmediately?: boolean;
  /**
   * @remarks
   * Specifies whether to pause scheduling. Valid values:
   * 
   * - true: Pauses scheduling.
   * - false: Does not pause scheduling.
   * 
   * This parameter corresponds to the Pause Scheduling option in Schedule Configuration > Time Attributes > Schedule Type for a data development task in the [DataWorks console](https://workbench.data.aliyun.com/console).
   * 
   * @example
   * false
   */
  stop?: boolean;
  /**
   * @remarks
   * The timeout definition in the scheduling configuration.
   * 
   * @example
   * 1
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      advancedSettings: 'AdvancedSettings',
      applyScheduleImmediately: 'ApplyScheduleImmediately',
      autoParsing: 'AutoParsing',
      autoRerunIntervalMillis: 'AutoRerunIntervalMillis',
      autoRerunTimes: 'AutoRerunTimes',
      connectionName: 'ConnectionName',
      content: 'Content',
      cronExpress: 'CronExpress',
      cycleType: 'CycleType',
      dependentNodeIdList: 'DependentNodeIdList',
      dependentType: 'DependentType',
      endEffectDate: 'EndEffectDate',
      fileDescription: 'FileDescription',
      fileFolderPath: 'FileFolderPath',
      fileId: 'FileId',
      fileName: 'FileName',
      ignoreParentSkipRunningProperty: 'IgnoreParentSkipRunningProperty',
      imageId: 'ImageId',
      inputList: 'InputList',
      inputParameters: 'InputParameters',
      outputList: 'OutputList',
      outputParameters: 'OutputParameters',
      owner: 'Owner',
      paraValue: 'ParaValue',
      projectId: 'ProjectId',
      projectIdentifier: 'ProjectIdentifier',
      rerunMode: 'RerunMode',
      resourceGroupIdentifier: 'ResourceGroupIdentifier',
      schedulerType: 'SchedulerType',
      startEffectDate: 'StartEffectDate',
      startImmediately: 'StartImmediately',
      stop: 'Stop',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedSettings: 'string',
      applyScheduleImmediately: 'boolean',
      autoParsing: 'boolean',
      autoRerunIntervalMillis: 'number',
      autoRerunTimes: 'number',
      connectionName: 'string',
      content: 'string',
      cronExpress: 'string',
      cycleType: 'string',
      dependentNodeIdList: 'string',
      dependentType: 'string',
      endEffectDate: 'number',
      fileDescription: 'string',
      fileFolderPath: 'string',
      fileId: 'number',
      fileName: 'string',
      ignoreParentSkipRunningProperty: 'boolean',
      imageId: 'string',
      inputList: 'string',
      inputParameters: 'string',
      outputList: 'string',
      outputParameters: 'string',
      owner: 'string',
      paraValue: 'string',
      projectId: 'number',
      projectIdentifier: 'string',
      rerunMode: 'string',
      resourceGroupIdentifier: 'string',
      schedulerType: 'string',
      startEffectDate: 'number',
      startImmediately: 'boolean',
      stop: 'boolean',
      timeout: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

