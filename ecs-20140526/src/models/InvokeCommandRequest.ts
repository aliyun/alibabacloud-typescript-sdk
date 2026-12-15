// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeCommandRequestResourceTag extends $dara.Model {
  /**
   * @remarks
   * The tag key used to filter instances.
   * 
   * Precautions:
   * 
   * - This parameter conflicts with the InstanceId parameter. You cannot specify both parameters at the same time.
   * 
   * - Valid values of N: 1 to 10. The value cannot be an empty string.
   * 
   * - The number of instances under the tag cannot exceed the limit on the number of InstanceId.N values. If the number of instances exceeds the limit, we recommend that you control the number of instances by adding batch tags, such as batch: b1.
   * 
   * - The value can be up to 64 characters in length and cannot start with aliyun or acs:. It cannot contain http:// or https://.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value used to filter instances.
   * 
   * Precautions:
   * 
   * - Valid values of N: 1 to 10.
   * - The value can be an empty string.
   * - The value can be up to 128 characters in length and cannot contain http:// or https://.
   * 
   * @example
   * TestValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class InvokeCommandRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the command to execute. Valid values of N: 1 to 20. The value cannot be an empty string.
   * 
   * If you use a single tag to filter resources, the resource count returned cannot exceed 1,000. If you use multiple tags to filter resources, the resource count of resources that have multiple tags attached cannot exceed 1,000. If the resource count exceeds 1,000, you must use the [ListTagResources](https://help.aliyun.com/document_detail/110425.html) operation to query the resources.
   * 
   * The value can be up to 64 characters in length and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the command execution. Valid values of N: 1 to 20. The value can be an empty string.
   * 
   * The value can be up to 128 characters in length and cannot contain `http://` or `https://`.
   * 
   * @example
   * TestValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class InvokeCommandRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can only contain ASCII characters and cannot exceed 64 characters in length. For more information, see [Ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The command ID. You can call the [DescribeCommands](https://help.aliyun.com/document_detail/64843.html) operation to query all available command IDs. 
   * 
   * > For public commands, you can run them by command name. For more information, see [View and run Cloud Assistant public commands](https://help.aliyun.com/document_detail/429635.html).
   * 
   * This parameter is required.
   * 
   * @example
   * c-e996287206324975b5fbe1d****
   */
  commandId?: string;
  /**
   * @remarks
   * The container ID. Only 64-bit hexadecimal strings are supported. You can use the `docker://`, `containerd://`, or `cri-o://` prefix to specify the container runtime.
   * 
   * Precautions:
   * - If you specify this parameter, Cloud Assistant runs the script in the specified container on the instance.
   * - If you specify this parameter, this feature is supported only on Linux instances where the Cloud Assistant Agent version is 2.2.3.344 or later.
   * 
   *     - For more information about how to view the Cloud Assistant Agent version, see [Install the Cloud Assistant Agent](https://help.aliyun.com/document_detail/64921.html).
   *     - For more information about how to upgrade the Cloud Assistant Agent version, see [Upgrade or disable the upgrade of the Cloud Assistant Agent](https://help.aliyun.com/document_detail/134383.html).
   * 
   * - If you specify this parameter, the `Username` parameter specified in this operation and the `WorkingDir` parameter specified in [CreateCommand](https://help.aliyun.com/document_detail/64844.html) do not take effect. You can only run the command as the default user of the container in the default working directory of the container. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * - If you specify this parameter, only shell scripts can be run in Linux containers. You cannot specify the interpreter for the script content at the beginning of the script by using a command similar to `#!/usr/bin/python`. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * 
   * @example
   * ab141ddfbacfe02d9dbc25966ed971536124527097398d419a6746873fea****
   */
  containerId?: string;
  /**
   * @remarks
   * The container name.
   * 
   * Precautions:
   * - If you specify this parameter, Cloud Assistant runs the script in the specified container on the instance.
   * - If you specify this parameter, this feature is supported only on Linux instances where the Cloud Assistant Agent version is 2.2.3.344 or later.
   * 
   *     - For more information about how to view the Cloud Assistant Agent version, see [Install the Cloud Assistant Agent](https://help.aliyun.com/document_detail/64921.html).
   *     - For more information about how to upgrade the Cloud Assistant Agent version, see [Upgrade or disable the upgrade of the Cloud Assistant Agent](https://help.aliyun.com/document_detail/134383.html).
   * - If you specify this parameter, the `Username` parameter specified in this operation and the `WorkingDir` parameter specified in [CreateCommand](https://help.aliyun.com/document_detail/64844.html) do not take effect. You can only run the command as the default user of the container in the default working directory of the container. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * - If you specify this parameter, only shell scripts can be run in Linux containers. You cannot specify the interpreter for the script content at the beginning of the script by using a command similar to `#!/usr/bin/python`. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * 
   * @example
   * test-container
   */
  containerName?: string;
  /**
   * @remarks
   * The execution time of the scheduled command. Three scheduled execution modes are supported: execution at fixed intervals (based on rate expressions), one-time execution at a specified time, and clock-based scheduled execution (based on cron expressions).
   * 
   * - Execution at fixed intervals: based on rate expressions, the command is run at the specified time interval. The time interval can be specified in seconds (s), minutes (m), hours (h), or days (d). This mode is suitable for scenarios where tasks are run at fixed intervals. The format is `rate(<interval value><interval unit>)`. For example, to run the command every 5 minutes, the format is `rate(5m)`. The following limits apply to execution at fixed intervals:
   *     - The specified time interval must not exceed 7 days, must not be less than 60 seconds, and must be greater than the timeout period of the scheduled task.
   *     - The execution interval is based only on the fixed frequency and is independent of the actual time required to run the task. For example, if you set the command to run every 5 minutes and the task takes 2 minutes to complete, the next execution starts 3 minutes after the task is completed.
   *     - The task is not run immediately upon creation. For example, if you set the command to run every 5 minutes, the command is not run immediately upon task creation. Instead, the first execution starts 5 minutes after the task is created.
   * 
   * - One-time execution at a specified time: the command is run once at the specified time in the specified time zone. The format is `at(yyyy-MM-dd HH:mm:ss <time zone>)`, which means `at(year-month-day hour:minute:second <time zone>)`. If you do not specify a time zone, the UTC time zone is used by default. The time zone supports the following three formats:
   *     - Full name of the time zone: for example, `Asia/Shanghai` (China/Shanghai time) and `America/Los_Angeles` (US/Los Angeles time).
   *     - Offset of the time zone relative to Greenwich Mean Time (GMT): for example, `GMT+8:00` (East 8th zone) and `GMT-7:00` (West 7th zone). When you use the GMT format, leading zeros are not supported for the hour.
   *     - Time zone abbreviation: only UTC (Coordinated Universal Time) is supported.
   * 
   *   For example, to run the command once at 13:15:30 on June 6, 2022 in the China/Shanghai time zone, the format is `at(2022-06-06 13:15:30 Asia/Shanghai)`. To run the command once at 13:15:30 on June 6, 2022 in the West 7th zone, the format is `at(2022-06-06 13:15:30 GMT-7:00)`.
   * 
   * - Clock-based scheduled execution (based on cron expressions): the command is run based on the scheduled task specified by a cron expression. The format is `<seconds> <minutes> <hours> <day of month> <month> <day of week> <year (optional)> <time zone>`, which means `<cron expression> <time zone>`. In the specified time zone, the execution time of the scheduled task is calculated based on the cron expression and the command is run. If you do not specify a time zone, the system time zone of the instance where the scheduled task is run is used by default. For more information about cron expressions, see [Cron expressions](https://help.aliyun.com/document_detail/64769.html). The time zone supports the following three formats:
   *     - Full name of the time zone: for example, `Asia/Shanghai` (China/Shanghai time) and `America/Los_Angeles` (US/Los Angeles time).
   *     - Offset of the time zone relative to GMT: for example, `GMT+8:00` (East 8th zone) and `GMT-7:00` (West 7th zone). When you use the GMT format, leading zeros are not supported for the hour.
   *     - Time zone abbreviation: only UTC is supported.
   *   For example, to run the command once at 10:15 every day in 2022 in the China/Shanghai time zone, the format is `0 15 10 ? * * 2022 Asia/Shanghai`. To run the command every half hour from 10:00 to 11:30 every day in 2022 in the East 8th zone, the format is `0 0/30 10-11 * * ? 2022 GMT+8:00`. To run the command every 5 minutes from 14:00 to 14:55 every day in October every two years starting from 2022 in the UTC time zone, the format is `0 0/5 14 * 10 ? 2022/2 UTC`.
   * 
   *     > The minimum time interval must be greater than or equal to the timeout period of the scheduled task and must not be less than 10 seconds.
   */
  frequency?: string;
  /**
   * @remarks
   * The list of instances on which you want to run the command. You can specify up to 100 instance IDs. Valid values of N: 1 to 100.
   * 
   * You can also apply for a quota increase in Quota Center. The quota name is the maximum number of instances supported for command execution.
   * 
   * @example
   * ["i-bp185dy2o3o6n****"]
   */
  instanceId?: string[];
  /**
   * @remarks
   * The bootstrap program for script execution. The length cannot exceed 1 KB.
   * 
   * @example
   * python3 -u {{ACS::ScriptFileName|Ext(".py")}}
   */
  launcher?: string;
  /**
   * @remarks
   * The OSS delivery configuration for the command execution output.
   * 
   * - Format: oss://${BucketName}/${Prefix}. ${BucketName} is the name of the OSS bucket to which the output is delivered, and ${Prefix} is the directory prefix to which the output is delivered.
   * 
   * @example
   * oss://testBucket/testPrefix
   */
  ossOutputDelivery?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The key-value pairs of custom parameters passed when the command is run if the custom parameter feature is enabled. The number of custom parameters ranges from 0 to 10.
   * 
   * - The key in the map cannot be an empty string and can be up to 64 characters in length.
   * - The value in the map can be an empty string.
   * - The total length of the custom parameters and the original command content after Base64 encoding cannot exceed 24 KB.
   * - The set of custom parameter names must be a subset of the parameter set defined when the command was created. For parameters that are not passed, you can use an empty string instead.
   * 
   * You can leave this parameter unspecified to disable custom parameters.
   * 
   * @example
   * {"name":"Jack", "accessKey":"LTAI************"}
   */
  parameters?: { [key: string]: any };
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The execution mode of the command. Valid values:
   * 
   * - Once: runs the command immediately.
   * - Period: runs the command on a schedule. When this parameter is set to `Period`, you must also specify the `Frequency` parameter.
   * - NextRebootOnly: automatically runs the command the next time the instance starts.
   * - EveryReboot: automatically runs the command every time the instance starts.
   * - DryRun: only prechecks the request. The command execution does not take effect. The check items include request parameters, instance execution environment, and Cloud Assistant Agent running status.
   * 
   * Default value:
   * 
   * - If you do not specify the `Frequency` parameter, the default value is `Once`.
   * - If you specify the `Frequency` parameter, the value is processed as `Period` regardless of whether this parameter is set.
   * 
   * Precautions:
   * 
   * - You can call the [StopInvocation](https://help.aliyun.com/document_detail/64838.html) operation to stop a pending or scheduled command.
   * - When this parameter is set to `Period` or `EveryReboot`, you can call the [DescribeInvocationResults](https://help.aliyun.com/document_detail/64845.html) operation and specify `IncludeHistory=true` to view the historical records of scheduled command executions.
   * 
   * @example
   * Once
   */
  repeatMode?: string;
  /**
   * @remarks
   * The ID of the resource group to which the command execution belongs. When you specify this parameter:
   * 
   * - If the ECS instance specified by InstanceId belongs to a non-default resource group, the instance must belong to this resource group.
   * 
   * - You can filter command execution results by specifying this parameter by calling the [DescribeInvocations](https://help.aliyun.com/document_detail/64840.html) or [DescribeInvocationResults](https://help.aliyun.com/document_detail/64845.html) operation.
   * 
   * @example
   * rg-bp67acfmxazb4p****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of tags used to filter instances. You can run commands in batches on instances that have the same tags without specifying InstanceId.
   */
  resourceTag?: InvokeCommandRequestResourceTag[];
  /**
   * @remarks
   * The list of tags.
   */
  tag?: InvokeCommandRequestTag[];
  /**
   * @remarks
   * The mode used when the task is stopped (manually stopped or interrupted due to execution timeout). Valid values:
   * - Process: stops the current script process.
   * - ProcessTree: stops the current process tree (the script process and all child processes created by it).
   * 
   * @example
   * ProcessTree
   */
  terminationMode?: string;
  /**
   * @remarks
   * > **[Deprecated]** This parameter is deprecated and does not take effect even if it is specified.
   * 
   * @example
   * true
   */
  timed?: boolean;
  /**
   * @remarks
   * The timeout period for running the command. Unit: seconds.
   * 
   * - The value cannot be less than 10.
   * 
   * - A timeout occurs when the command cannot be run due to process issues, missing modules, or a missing Cloud Assistant Agent. After a timeout, the command process is forcibly terminated.
   * 
   * - If you do not specify this value, the timeout period specified when the command was created is used.
   * 
   * - This value applies only to the current command execution and does not change the timeout period of the command itself.
   * 
   * @example
   * 60
   */
  timeout?: number;
  /**
   * @remarks
   * The name of the user that runs the command on the ECS instance. The name can be up to 255 characters in length.
   * 
   * - For Linux ECS instances, the command is run by the root user by default.
   * - For Windows ECS instances, the command is run by the System user by default.
   * 
   * You can also specify another existing user on the instance to run the command. Running Cloud Assistant commands as a regular user is more secure. For more information, see [Specify a regular user to run Cloud Assistant commands](https://help.aliyun.com/document_detail/203771.html).
   * 
   * @example
   * test
   */
  username?: string;
  /**
   * @remarks
   * The name of the password for the user that runs the command on a Windows instance. The name can be up to 255 characters in length.
   * 
   * To run a command as a non-default user (other than System) on a Windows instance, you must specify both the `Username` parameter and this parameter. To reduce the risk of password leakage, you must store the plaintext password in the parameter repository of CloudOps Orchestration Service (OOS) and specify only the password name here. For more information, see [Encrypted parameters](https://help.aliyun.com/document_detail/186828.html) and [Configure a regular user to run Cloud Assistant commands](https://help.aliyun.com/document_detail/203771.html).
   * 
   * > You do not need to specify this parameter when you run the command as the root user on a Linux instance or the System user on a Windows instance.
   * 
   * @example
   * axtSecretPassword
   */
  windowsPasswordName?: string;
  /**
   * @remarks
   * The directory in which the command is run on the ECS instance. The length cannot exceed 200 characters.
   * - If you do not specify this value, the running directory specified when the command was created is used.
   * - This value applies only to the current command execution and does not change the running directory of the command itself.
   * 
   * @example
   * /home/user
   */
  workingDir?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      commandId: 'CommandId',
      containerId: 'ContainerId',
      containerName: 'ContainerName',
      frequency: 'Frequency',
      instanceId: 'InstanceId',
      launcher: 'Launcher',
      ossOutputDelivery: 'OssOutputDelivery',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      parameters: 'Parameters',
      regionId: 'RegionId',
      repeatMode: 'RepeatMode',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      resourceTag: 'ResourceTag',
      tag: 'Tag',
      terminationMode: 'TerminationMode',
      timed: 'Timed',
      timeout: 'Timeout',
      username: 'Username',
      windowsPasswordName: 'WindowsPasswordName',
      workingDir: 'WorkingDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      commandId: 'string',
      containerId: 'string',
      containerName: 'string',
      frequency: 'string',
      instanceId: { 'type': 'array', 'itemType': 'string' },
      launcher: 'string',
      ossOutputDelivery: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      parameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      regionId: 'string',
      repeatMode: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourceTag: { 'type': 'array', 'itemType': InvokeCommandRequestResourceTag },
      tag: { 'type': 'array', 'itemType': InvokeCommandRequestTag },
      terminationMode: 'string',
      timed: 'boolean',
      timeout: 'number',
      username: 'string',
      windowsPasswordName: 'string',
      workingDir: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceId)) {
      $dara.Model.validateArray(this.instanceId);
    }
    if(this.parameters) {
      $dara.Model.validateMap(this.parameters);
    }
    if(Array.isArray(this.resourceTag)) {
      $dara.Model.validateArray(this.resourceTag);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

