// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInvocationsResponseBodyInvocationsInvocationInvokeNodesInvokeNode extends $dara.Model {
  /**
   * @remarks
   * The start time of the command execution. The time follows the ISO 8601 standard, and Z in the example indicates UTC.
   * 
   * @example
   * 2023-02-06T07:12:50Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The length of the truncated and discarded text when the text length in the Output field exceeds 24 KB.
   * 
   * @example
   * 0
   */
  dropped?: number;
  /**
   * @remarks
   * The error code for the file delivery failure. Valid values:
   * 
   * - Empty: The file is delivered normally.
   * - NodeNotExists: The specified instance does not exist or has been released.
   * - NodeReleased: The instance was released during file delivery.
   * - NodeNotRunning: The instance was not in the Running state when the file delivery task was created.
   * - AccountNotExists: The specified account does not exist.
   * - ClientNotRunning: Cloud Assistant Agent is not running.
   * - ClientNotResponse: Cloud Assistant Agent is not responding.
   * - ClientIsUpgrading: Cloud Assistant Agent is being upgraded.
   * - ClientNeedUpgrade: Cloud Assistant Agent needs to be upgraded.
   * - DeliveryTimeout: The file delivery timed out.
   * - FileCreateFail: File creation failed.
   * - FileAlreadyExists: A file with the same name already exists in the same path.
   * - FileContentInvalid: The file content is invalid.
   * - FileNameInvalid: The file name is invalid.
   * - FilePathInvalid: The file path is invalid.
   * - FileAuthorityInvalid: The file permissions are invalid.
   * - UserGroupNotExists: The specified user group does not exist when sending the file.
   * 
   * @example
   * NodeNotExists
   */
  errorCode?: string;
  /**
   * @remarks
   * The details of the cause for the command delivery or execution failure. Valid values:
   * - Empty: The command is executed normally.
   * - the specified node does not exists: The specified instance does not exist or has been released.
   * - the node has node when create task: The instance was released during command execution.
   * - the node is not running when create task: The instance was not in the Running state during command execution.
   * - the command is not applicable: The command is not applicable to the specified instance.
   * - the specified account does not exists: The specified account does not exist.
   * - the specified directory does not exists: The specified directory does not exist.
   * - the cron job expression is invalid: The specified cron expression is invalid.
   * - the aliyun service is not running on the instance: Cloud Assistant Agent is not running.
   * - the aliyun service in the instance does not response: Cloud Assistant Agent is not responding.
   * - the aliyun service in the node is upgrading now: Cloud Assistant Agent is being upgraded.
   * - the aliyun service in the node need upgrade: Cloud Assistant Agent needs to be upgraded.
   * - the command delivery has been timeout: The command delivery timed out.
   * - the command execution has been timeout: The command execution timed out.
   * - the command execution got an exception: An exception occurred during command execution.
   * - the command execution has been interrupted: The command execution was interrupted.
   * - the command execution exit code is not zero: The command execution is complete, but the exit code is not 0.
   * - the specified node has been released: The instance was released during file delivery.
   * 
   * @example
   * the specified node does not exists
   */
  errorInfo?: string;
  /**
   * @remarks
   * The exit code of the command process. Valid values:
   * 
   * - For Linux instances, the exit code of the shell process.
   * - For Windows instances, the exit code of the batch or PowerShell process.
   * 
   * @example
   * 0
   */
  exitCode?: number;
  /**
   * @remarks
   * The completion time. The time follows the ISO 8601 standard, and Z in the example indicates UTC.
   * 
   * @example
   * 2023-02-06T07:12:50Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The command execution status on a single instance. Valid values:
   * - Pending: The system is verifying or sending the command.
   * - Invalid: The specified command type or parameter is invalid.
   * - Aborted: Failed to send the command to the instance. The instance must be in the Running state, and the command must be sent within 1 minute.
   * - Running: The command is running on the instance.
   * - Success:
   *     - One-time execution: The command execution is complete, and the exit code is 0.
   *     - Scheduled execution: The previous execution was successful with an exit code of 0, and the specified schedule has ended.
   * - Failed:
   *     - One-time execution: The command execution is complete, but the exit code is not 0.
   *     - Scheduled execution: The previous execution completed with a non-zero exit code, and the specified schedule will be terminated.
   * - Error: An exception occurred during command execution and the execution cannot continue.
   * - Timeout: The command execution timed out.
   * - Cancelled: The command execution was canceled before it started.
   * - Stopping: The task is being stopped.
   * - Terminated: The command was terminated while running.
   * - Scheduled:
   *     - One-time execution: Not applicable. This status does not appear.
   *     - Scheduled execution: Waiting to be executed.
   * 
   * @example
   * Pending
   */
  invocationStatus?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * e01-cn-lbj36wkp70b
   */
  nodeId?: string;
  /**
   * @remarks
   * The command execution status on a single instance.
   * 
   * @example
   * Finished
   */
  nodeInvokeStatus?: string;
  /**
   * @remarks
   * The output of the command.
   * 
   * - If ContentEncoding is set to PlainText, the original output is returned.
   * - If ContentEncoding is set to Base64, the Base64-encoded output is returned.
   * 
   * @example
   * OutPutTestmsg
   */
  output?: string;
  /**
   * @remarks
   * The number of times the command was executed on the instance.
   * - If the execution mode is one-time execution, the value is 0 or 1.
   * - If the execution mode is scheduled execution, the value is the total number of executions.
   * 
   * @example
   * 0
   */
  repeats?: number;
  /**
   * @remarks
   * The start time. The time follows the ISO 8601 standard, and Z in the example indicates UTC.
   * 
   * @example
   * 2019-12-20T06:15:55Z
   */
  startTime?: string;
  /**
   * @remarks
   * The time when the StopInvocation operation was called to stop the command execution. The time follows the ISO 8601 standard, and Z in the example indicates UTC.
   * 
   * @example
   * 2019-12-20T06:15:55Z
   */
  stopTime?: string;
  /**
   * @remarks
   * Specifies whether the queried command will be automatically executed in the future. Valid values:
   * 
   * - true: Queries commands for which the RepeatMode parameter is set to Period, NextRebootOnly, or EveryReboot when calling RunCommand or InvokeCommand.
   * - false: Queries commands in the following two states. This is the default value.
   *     - Commands for which the RepeatMode parameter is set to Once when calling RunCommand or InvokeCommand.
   *     - Commands that have been canceled, stopped, or completed.
   * 
   * @example
   * false
   */
  timed?: string;
  /**
   * @remarks
   * The update time. The time follows the ISO 8601 standard, and Z in the example indicates UTC.
   * 
   * @example
   * 2023-02-06T07:12:50Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      dropped: 'Dropped',
      errorCode: 'ErrorCode',
      errorInfo: 'ErrorInfo',
      exitCode: 'ExitCode',
      finishTime: 'FinishTime',
      invocationStatus: 'InvocationStatus',
      nodeId: 'NodeId',
      nodeInvokeStatus: 'NodeInvokeStatus',
      output: 'Output',
      repeats: 'Repeats',
      startTime: 'StartTime',
      stopTime: 'StopTime',
      timed: 'Timed',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      dropped: 'number',
      errorCode: 'string',
      errorInfo: 'string',
      exitCode: 'number',
      finishTime: 'string',
      invocationStatus: 'string',
      nodeId: 'string',
      nodeInvokeStatus: 'string',
      output: 'string',
      repeats: 'number',
      startTime: 'string',
      stopTime: 'string',
      timed: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInvocationsResponseBodyInvocationsInvocationInvokeNodes extends $dara.Model {
  /**
   * @remarks
   * The command execution records of the node.
   */
  invokeNode?: DescribeInvocationsResponseBodyInvocationsInvocationInvokeNodesInvokeNode[];
  static names(): { [key: string]: string } {
    return {
      invokeNode: 'InvokeNode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invokeNode: { 'type': 'array', 'itemType': DescribeInvocationsResponseBodyInvocationsInvocationInvokeNodesInvokeNode },
    };
  }

  validate() {
    if(Array.isArray(this.invokeNode)) {
      $dara.Model.validateArray(this.invokeNode);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInvocationsResponseBodyInvocationsInvocation extends $dara.Model {
  /**
   * @remarks
   * The command content.
   * 
   * - If ContentEncoding is set to PlainText, the original script content is returned.
   * - If ContentEncoding is set to Base64, the Base64-encoded script content is returned.
   * 
   * @example
   * cnBtIC1xYSB8IGdyZXAgdnNm****
   */
  commandContent?: string;
  /**
   * @remarks
   * The command description.
   * 
   * @example
   * testDescription
   */
  commandDescription?: string;
  /**
   * @remarks
   * The command name.
   * 
   * @example
   * CommandTestName
   */
  commandName?: string;
  /**
   * @remarks
   * The time when the task was created. The time follows the ISO 8601 standard, and Z in the example indicates UTC.
   * 
   * @example
   * 2020-01-19T09:15:46Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The execution time of scheduled commands.
   */
  frequency?: string;
  /**
   * @remarks
   * The overall execution status of the command. The overall execution status depends on the combined execution status of all instances involved in the invocation. Valid values:
   * - Pending: The system is verifying or sending the command. If the execution status of at least one instance is Pending, the overall execution status is Pending.
   * - Scheduled: The scheduled command has been sent and is waiting to be executed. If the execution status of at least one instance is Scheduled, the overall execution status is Scheduled.
   * - Running: The command is running on the instances. If the execution status of at least one instance is Running, the overall execution status is Running.
   * - Success: The execution status of all instances is Stopped or Success, and the execution status of at least one instance is Success.
   *     - For tasks that run immediately: The command execution is complete, and the exit code is 0.
   *     - For scheduled tasks: The most recent execution was successful with an exit code of 0, and all specified execution times have elapsed.
   * - Failed: The execution status of all instances is Stopped or Failed. The overall execution status is Failed if the execution status of one or more instances is any of the following:
   *     - Invalid: Command verification failed.
   *     - Aborted: Command sending failed.
   *     - Failed: Command execution is complete, but the exit code is not 0.
   *     - Timeout: Command execution timed out.
   *     - Error: An exception occurred during command execution.
   * - Stopping: The task is being stopped. If the execution status of at least one instance is Stopping, the overall execution status is Stopping.
   * - Stopped: The task has been stopped. If the execution status of all instances is Stopped, the overall execution status is Stopped. The overall execution status is Stopped if the execution status of one or more instances is any of the following:
   *     - Cancelled: The task was canceled.
   *     - Terminated: The task was terminated.
   * - PartialFailed: The command execution succeeded on some instances and failed on others. If the execution status of all instances is Success, Failed, or Stopped, the overall execution status is PartialFailed.
   * 
   * > The InvokeStatus response parameter has a similar meaning to this parameter, but we recommend that you check this return value.
   * 
   * @example
   * Success
   */
  invocationStatus?: string;
  /**
   * @remarks
   * The invocation ID.
   * 
   * @example
   * t-ind3k9ytvvduoe8
   */
  invokeId?: string;
  /**
   * @remarks
   * The command execution records.
   */
  invokeNodes?: DescribeInvocationsResponseBodyInvocationsInvocationInvokeNodes;
  /**
   * @remarks
   * The overall execution status of the command. The overall execution status depends on the combined execution status of one or more instances in the invocation. Valid values: 
   *          
   * - Running:
   *     - Scheduled execution: The execution status remains Running until the scheduled command is manually stopped.
   *     - One-time execution: The overall execution status is Running as long as there is an ongoing command process.
   * - Finished:
   *     - Scheduled execution: The command process cannot be Finished.
   *     - One-time execution: All instances have completed the execution, or the command processes on some instances are manually stopped while the execution on the remaining instances is completed.
   * - Failed:
   *     - Scheduled execution: The command process cannot be Failed.
   *     - One-time execution: The execution failed on all instances.
   * - Stopped: The command is stopped.
   * - Stopping: The command is being stopped.
   * - PartialFailed: The execution partially failed. This value does not take effect if the InstanceId parameter is also specified.
   * 
   * @example
   * Running
   */
  invokeStatus?: string;
  /**
   * @remarks
   * The custom parameters in the command.
   * 
   * @example
   * {}
   */
  parameters?: string;
  /**
   * @remarks
   * The execution mode of the command. Valid values:
   * - Once: Executes the command immediately.
   * - Period: Executes the command on a schedule.
   * - NextRebootOnly: Automatically executes the command the next time the instance starts.
   * - EveryReboot: Automatically executes the command every time the instance starts.
   * 
   * @example
   * Once
   */
  repeatMode?: string;
  /**
   * @remarks
   * The timeout period for executing the command. Unit: seconds.
   * 
   * @example
   * 60
   */
  timeout?: number;
  /**
   * @remarks
   * The username of the user who executes the command.
   * 
   * @example
   * root
   */
  username?: string;
  /**
   * @remarks
   * The working directory of the command on the instance.
   * 
   * @example
   * /home
   */
  workingDir?: string;
  static names(): { [key: string]: string } {
    return {
      commandContent: 'CommandContent',
      commandDescription: 'CommandDescription',
      commandName: 'CommandName',
      creationTime: 'CreationTime',
      frequency: 'Frequency',
      invocationStatus: 'InvocationStatus',
      invokeId: 'InvokeId',
      invokeNodes: 'InvokeNodes',
      invokeStatus: 'InvokeStatus',
      parameters: 'Parameters',
      repeatMode: 'RepeatMode',
      timeout: 'Timeout',
      username: 'Username',
      workingDir: 'WorkingDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commandContent: 'string',
      commandDescription: 'string',
      commandName: 'string',
      creationTime: 'string',
      frequency: 'string',
      invocationStatus: 'string',
      invokeId: 'string',
      invokeNodes: DescribeInvocationsResponseBodyInvocationsInvocationInvokeNodes,
      invokeStatus: 'string',
      parameters: 'string',
      repeatMode: 'string',
      timeout: 'number',
      username: 'string',
      workingDir: 'string',
    };
  }

  validate() {
    if(this.invokeNodes && typeof (this.invokeNodes as any).validate === 'function') {
      (this.invokeNodes as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInvocationsResponseBodyInvocations extends $dara.Model {
  /**
   * @remarks
   * The file delivery records.
   */
  invocation?: DescribeInvocationsResponseBodyInvocationsInvocation[];
  static names(): { [key: string]: string } {
    return {
      invocation: 'Invocation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invocation: { 'type': 'array', 'itemType': DescribeInvocationsResponseBodyInvocationsInvocation },
    };
  }

  validate() {
    if(Array.isArray(this.invocation)) {
      $dara.Model.validateArray(this.invocation);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInvocationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The invocation records.
   */
  invocations?: DescribeInvocationsResponseBodyInvocations;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4FD06DF0-9167-5C6F-A145-F30CA4A15D54
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      invocations: 'Invocations',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invocations: DescribeInvocationsResponseBodyInvocations,
      requestId: 'string',
    };
  }

  validate() {
    if(this.invocations && typeof (this.invocations as any).validate === 'function') {
      (this.invocations as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

