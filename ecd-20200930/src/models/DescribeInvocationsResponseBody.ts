// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInvocationsResponseBodyInvocationsInvokeDesktops extends $dara.Model {
  /**
   * @remarks
   * The time when the script process was created. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-12-20T06:15:54Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * @example
   * ecd-7w78ozhjcwa3u****
   */
  desktopId?: string;
  /**
   * @remarks
   * The name of the cloud desktop.
   * 
   * @example
   * demo1234
   */
  desktopName?: string;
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
   * The error code for the failure to deliver or execute the command. Valid values:
   * 
   * - Empty: The command runs normally.
   * - InstanceNotExists: The specified cloud desktop does not exist or has been released.
   * - InstanceReleased: The cloud desktop was released during the task execution.
   * - InstanceNotRunning: The cloud desktop was not running when the task was created.
   * - CommandNotApplicable: The command is not applicable to the specified cloud desktop.
   * - ClientNotRunning: The Cloud Assistant client is not running.
   * - ClientNotResponse: The Cloud Assistant client is not responding.
   * - ClientIsUpgrading: The Cloud Assistant client is being upgraded.
   * - ClientNeedUpgrade: The Cloud Assistant client needs to be upgraded.
   * - DeliveryTimeout: The command delivery timed out.
   * - ExecutionTimeout: The command execution timed out.
   * - ExecutionException: An exception occurred during command execution.
   * - ExecutionInterrupted: The command execution task was interrupted.
   * - ExitCodeNonzero: The command execution completed, but the exit code is not 0.
   * 
   * @example
   * InstanceNotExists
   */
  errorCode?: string;
  /**
   * @remarks
   * The details about the failure to deliver or execute the command. Valid values:
   * 
   * - Empty: The command runs normally.
   * - the specified instance does not exists: The specified cloud desktop does not exist or has been released.
   * - the instance has released when create task: The cloud desktop was released during the task execution.
   * - the instance is not running when create task: The cloud desktop was not running when the task was created.
   * - the command is not applicable: The command is not applicable to the specified cloud desktop.
   * - the aliyun service is not running on the instance: The Cloud Assistant client is not running.
   * - the aliyun service in the instance does not response: The Cloud Assistant client is not responding.
   * - the aliyun service in the instance is upgrading now: The Cloud Assistant client is being upgraded.
   * - the aliyun service in the instance need upgrade: The Cloud Assistant client needs to be upgraded.
   * - the command delivery has been timeout: The command delivery timed out.
   * - the command execution has been timeout: The command execution timed out.
   * - the command execution got an exception: An exception occurred during command execution.
   * - the command execution has been interrupted: The command execution task was interrupted.
   * - the command execution exit code is not zero: The command execution completed, but the exit code is not 0.
   * 
   * @example
   * The specified instance does not exist.
   */
  errorInfo?: string;
  /**
   * @remarks
   * The exit code of the script process.
   * 
   * @example
   * 0
   */
  exitCode?: number;
  /**
   * @remarks
   * The end time of the script process. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-12-20T06:15:56Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The script execution status of a single cloud desktop.
   * 
   * @example
   * Success
   */
  invocationStatus?: string;
  /**
   * @remarks
   * The JVS agent ID.
   * 
   * @example
   * jvs-7xjos2l****
   */
  jvsAgentId?: string;
  /**
   * @remarks
   * The output information of the script process.
   * 
   * - If the `IncludeOutput` request parameter is set to false, Output is not returned.
   * - If the `ContentEncoding` request parameter is set to Base64, Output is the output information encoded in Base64.
   * 
   * @example
   * OutPutTestmsg
   */
  output?: string;
  /**
   * @remarks
   * The number of times the command was executed on the cloud desktop.
   * 
   * @example
   * 0
   */
  repeats?: number;
  /**
   * @remarks
   * The time when the script process started to execute on the cloud desktop. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-12-20T06:15:55Z
   */
  startTime?: string;
  /**
   * @remarks
   * The time when the execution was stopped if the StopInvocation operation was called. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-12-25T09:15:47Z
   */
  stopTime?: string;
  /**
   * @remarks
   * The time when the task status was updated. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-12-25T06:15:56Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      desktopId: 'DesktopId',
      desktopName: 'DesktopName',
      dropped: 'Dropped',
      errorCode: 'ErrorCode',
      errorInfo: 'ErrorInfo',
      exitCode: 'ExitCode',
      finishTime: 'FinishTime',
      invocationStatus: 'InvocationStatus',
      jvsAgentId: 'JvsAgentId',
      output: 'Output',
      repeats: 'Repeats',
      startTime: 'StartTime',
      stopTime: 'StopTime',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      desktopId: 'string',
      desktopName: 'string',
      dropped: 'number',
      errorCode: 'string',
      errorInfo: 'string',
      exitCode: 'number',
      finishTime: 'string',
      invocationStatus: 'string',
      jvsAgentId: 'string',
      output: 'string',
      repeats: 'number',
      startTime: 'string',
      stopTime: 'string',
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

export class DescribeInvocationsResponseBodyInvocations extends $dara.Model {
  /**
   * @remarks
   * The script content, which is encoded in Base64 before transmission.
   * 
   * @example
   * cnBtIC1xYSB8IGdyZXAgdnNm****
   */
  commandContent?: string;
  /**
   * @remarks
   * The script type.
   * 
   * @example
   * RunPowerShellScript
   */
  commandType?: string;
  /**
   * @remarks
   * The time when the task was created. The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-12-19T09:15:46Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The cloud desktop scenario. Valid values:
   * - Classic: The classic cloud desktop scenario.
   * - JvsClaw: The JVS Claw cloud desktop scenario.
   * 
   * @example
   * Classic
   */
  desktopScenario?: string;
  /**
   * @remarks
   * The ID of the end user.
   * 
   * @example
   * User1
   */
  endUserId?: string;
  /**
   * @remarks
   * The overall execution status of the script. The overall execution status depends on the combined execution status of all cloud desktops in the current invocation. Valid values:
   * 
   * - Pending: The system is verifying or sending the command. If the script execution status of at least one cloud desktop is Pending, the overall execution status is Pending.
   * - Running: The command is running on the cloud desktops. If the script execution status of at least one cloud desktop is Running, the overall execution status is Running.
   * - Success: The script execution status on all cloud desktops is Stopped or Success, and the script execution status on at least one cloud desktop is Success. In this case, the overall execution status is Success.
   * - Failed: The script execution status on all cloud desktops is Stopped or Failed. In this case, the overall execution status is Failed. If the script execution status on a cloud desktop is one of the following, the returned value is Failed:
   *     - Invalid: Command verification failed.
   *     - Aborted: Command sending failed.
   *     - Failed: Command execution completed but the exit code is not 0.
   *     - Timeout: Command execution timed out.
   *     - Error: An exception occurred during command execution.
   * - Stopping: The task is being stopped. If the script execution status of at least one instance is Stopping, the overall execution status is Stopping.
   * - Stopped: The task is stopped. If the script execution status of all instances is Stopped, the overall execution status is Stopped. If the script execution status on an instance is one of the following, the returned value is Stopped:
   *     - Cancelled: The task is canceled.
   *     - Terminated: The task is terminated.
   * - PartialFailed: The execution succeeded on some instances and failed on others. If the script execution status of all instances is Success, Failed, or Stopped, the overall execution status is PartialFailed.
   * 
   * @example
   * Pending
   */
  invocationStatus?: string;
  /**
   * @remarks
   * The total number of cloud desktops on which the script is executed.
   * 
   * @example
   * 1
   */
  invokeDesktopCount?: number;
  /**
   * @remarks
   * The total number of cloud desktops on which the script is successfully executed.
   * 
   * @example
   * 1
   */
  invokeDesktopSucceedCount?: number;
  /**
   * @remarks
   * The list of target cloud desktops for execution.
   */
  invokeDesktops?: DescribeInvocationsResponseBodyInvocationsInvokeDesktops[];
  /**
   * @remarks
   * The execution ID.
   * 
   * @example
   * t-hz0jdfwd9f****
   */
  invokeId?: string;
  /**
   * @remarks
   * The ID of the command task, which starts with ct-.
   * The ID of the first task in the invocation record.
   * 
   * @example
   * ct-0bf5d87fmqqmgxxxx
   */
  jobId?: string;
  static names(): { [key: string]: string } {
    return {
      commandContent: 'CommandContent',
      commandType: 'CommandType',
      creationTime: 'CreationTime',
      desktopScenario: 'DesktopScenario',
      endUserId: 'EndUserId',
      invocationStatus: 'InvocationStatus',
      invokeDesktopCount: 'InvokeDesktopCount',
      invokeDesktopSucceedCount: 'InvokeDesktopSucceedCount',
      invokeDesktops: 'InvokeDesktops',
      invokeId: 'InvokeId',
      jobId: 'JobId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commandContent: 'string',
      commandType: 'string',
      creationTime: 'string',
      desktopScenario: 'string',
      endUserId: 'string',
      invocationStatus: 'string',
      invokeDesktopCount: 'number',
      invokeDesktopSucceedCount: 'number',
      invokeDesktops: { 'type': 'array', 'itemType': DescribeInvocationsResponseBodyInvocationsInvokeDesktops },
      invokeId: 'string',
      jobId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.invokeDesktops)) {
      $dara.Model.validateArray(this.invokeDesktops);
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
   * The array of script execution records.
   */
  invocations?: DescribeInvocationsResponseBodyInvocations[];
  /**
   * @remarks
   * The pagination token returned by the current call.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6nmB7qrRFJ8vmttjxPL****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      invocations: 'Invocations',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invocations: { 'type': 'array', 'itemType': DescribeInvocationsResponseBodyInvocations },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.invocations)) {
      $dara.Model.validateArray(this.invocations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

