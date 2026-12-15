// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunCommandRequestResourceTag extends $dara.Model {
  /**
   * @remarks
   * The tag key used to filter instances.
   * 
   * Precautions:
   * 
   * - This parameter conflicts with the InstanceId parameter and cannot be specified at the same time.
   * 
   * - It cannot be an empty string once specified.
   * 
   * - The number of instances under the tag cannot exceed the limit of InstanceId.N. If the number of instances exceeds the limit, we recommend that you control the number of instances by adding batch tags, such as `batch: b1`.
   * 
   * - It can be up to 64 characters in length and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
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
   * - The value can be an empty string.
   * - It can be up to 128 characters in length and cannot contain `http://` or `https://`.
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

export class RunCommandRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the command to execute. It cannot be an empty string once specified.
   * 
   * If you use a single tag to filter resources, the resource count under the tag cannot exceed 1,000. If you use multiple tags to filter resources, the resource count of resources that are attached to all the specified tags cannot exceed 1,000. If the resource count exceeds 1,000, you must call the [ListTagResources](https://help.aliyun.com/document_detail/110425.html) operation to query the resources.
   * 
   * It can be up to 64 characters in length and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the command execution. The value can be an empty string.
   * 
   * It can be up to 128 characters in length and cannot contain `http://` or `https://`.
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

export class RunCommandRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must make sure that the value is unique among different requests. The **ClientToken** value can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [How to ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The command content. The command content can be plaintext or Base64-encoded. Take note of the following items:
   * 
   * - The size of the Base64-encoded command content cannot exceed 24 KB. You can use the KeepCommand parameter to specify whether to retain the command.
   * - If the command content is Base64-encoded, you must set ContentEncoding to Base64.
   * - If you set EnableParameter to true, the custom parameter feature is enabled in the command content:
   *     - Use {{}} to enclose custom parameters. Spaces and line breaks before and after the parameter names within {{}} are ignored.
   *     - You can specify up to 20 custom parameters.
   *     - Custom parameter names can contain letters, digits, hyphens (-), and underscores (_). The acs:: prefix is not supported for non-built-in environment parameters, and other characters are not supported. Parameter names are not case-sensitive.
   *     - A single custom parameter name cannot exceed 64 bytes in length.
   * 
   * - You can specify built-in environment parameters as custom parameters. You do not need to manually assign values to the parameters when you run the command. Cloud Assistant automatically replaces the parameters with the corresponding values in the environment. The following built-in environment parameters are supported:
   *     - {{ACS::RegionId}}: the region ID.
   *     - {{ACS::AccountId}}: the UID of the Alibaba Cloud account.
   *     - {{ACS::InstanceId}}: the instance ID. If the command is delivered to multiple instances and you want to specify {{ACS::InstanceId}} as a built-in environment parameter, make sure that the Cloud Assistant Agent is of the following versions or later:
   *         - Linux: 2.2.3.309
   *         - Windows: 2.1.3.309
   *     - {{ACS::InstanceName}}: the instance name. If the command is delivered to multiple instances and you want to specify {{ACS::InstanceName}} as a built-in environment parameter, make sure that the Cloud Assistant Agent is of the following versions or later:
   *         - Linux: 2.2.3.344
   *         - Windows: 2.1.3.344
   *     - {{ACS::InvokeId}}: the invocation ID. If you want to specify {{ACS::InvokeId}} as a built-in environment parameter, make sure that the Cloud Assistant Agent is of the following versions or later:
   *         - Linux: 2.2.3.309
   *         - Windows: 2.1.3.309
   *     - {{ACS::CommandId}}: the command ID. If you call this operation to run a command and want to specify {{ACS::CommandId}} as a built-in environment parameter, make sure that the Cloud Assistant Agent is of the following versions or later: 
   *         - Linux: 2.2.3.309
   *         - Windows: 2.1.3.309
   * 
   * This parameter is required.
   * 
   * @example
   * ZWNobyAxMjM=
   */
  commandContent?: string;
  /**
   * @remarks
   * The container ID. Only 64-bit hexadecimal strings are supported. The `docker://`, `containerd://`, or `cri-o://` prefix is allowed to explicitly specify the container runtime.
   * 
   * Precautions:
   * - If you specify this parameter, Cloud Assistant runs the script in the specified container on the instance.
   * - If you specify this parameter, the script can only be run on Linux instances where the Cloud Assistant Agent is version 2.2.3.344 or later.
   * - If you specify this parameter, the specified Username and WorkingDir parameters do not take effect. The command can only be run by the default user of the container in the default working directory of the container. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * > Only Shell scripts can be run in Linux containers. You cannot use a command like `#!/usr/bin/python` at the beginning of the script to specify the interpreter for the script content. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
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
   * - If you specify this parameter, the script can only be run on Linux instances where the Cloud Assistant Agent is version 2.2.3.344 or later.
   * - If you specify this parameter, the specified Username and WorkingDir parameters do not take effect. The command can only be run by the default user of the container in the default working directory of the container. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * > Only Shell scripts can be run in Linux containers. You cannot use a command like `#!/usr/bin/python` at the beginning of the script to specify the interpreter for the script content. For more information, see [Use Cloud Assistant to run commands in containers](https://help.aliyun.com/document_detail/456641.html).
   * 
   * @example
   * test-container
   */
  containerName?: string;
  /**
   * @remarks
   * The encoding mode of the command content specified by CommandContent. Valid values (case-insensitive):
   * 
   * - PlainText: no encoding. The command content is transmitted in plaintext.
   * - Base64: Base64 encoding.
   * 
   * Default value: PlainText. If you enter an invalid value, it is processed as PlainText.
   * 
   * @example
   * Base64
   */
  contentEncoding?: string;
  /**
   * @remarks
   * The command description. It supports all character sets and can be up to 512 characters in length.
   * 
   * @example
   * testDescription
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether the command contains custom parameters.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  enableParameter?: boolean;
  /**
   * @remarks
   * The execution time of the scheduled command. Three scheduled execution modes are supported: execution at fixed intervals based on rate expressions, one-time execution at a specified time, and clock-based scheduled execution based on cron expressions.
   * 
   * - Execution at fixed intervals: runs the command at the specified interval based on a rate expression. The interval can be specified in seconds (s), minutes (m), hours (h), or days (d). This mode is suitable for scenarios where tasks are run at fixed intervals. The format is `rate(<interval value><interval unit>)`. For example, to run the command every 5 minutes, use `rate(5m)`. The following limits apply to execution at fixed intervals:
   *     - The specified interval must be greater than or equal to 60 seconds and less than or equal to 7 days, and must be greater than the timeout period of the scheduled task.
   *     - The execution interval is based only on the fixed frequency and is independent of the actual time required to run the task. For example, if the command is scheduled to run every 5 minutes and the task takes 2 minutes to complete, the next round starts 3 minutes after the task is completed.
   *     - The task is not run immediately upon creation. For example, if the command is scheduled to run every 5 minutes, it is not run immediately when the task is created. Instead, it starts to run 5 minutes after the task is created.
   * 
   * - One-time execution at a specified time: runs the command once at the specified time zone and time point. The format is `at(yyyy-MM-dd HH:mm:ss <time zone>)`. If you do not specify a time zone, the UTC time zone is used by default. The time zone supports the following three formats:
   *     - Full name of the time zone: such as `Asia/Shanghai` and `America/Los_Angeles`.
   *     - Time zone offset from Greenwich Mean Time (GMT): such as `GMT+8:00` and `GMT-7:00`. When you use the GMT format, leading zeros are not supported for the hour.
   *     - Time zone abbreviation: only UTC is supported.
   * 
   *   For example, to run the command once at 13:15:30 on June 6, 2022 in the Asia/Shanghai time zone, use `at(2022-06-06 13:15:30 Asia/Shanghai)`. To run the command once at 13:15:30 on June 6, 2022 in the GMT-7:00 time zone, use `at(2022-06-06 13:15:30 GMT-7:00)`.
   * 
   * - Clock-based scheduled execution based on cron expressions: runs the command based on a cron expression. The format is `<seconds> <minutes> <hours> <day of month> <month> <day of week> <year (optional)> <time zone>`, which is `<cron expression> <time zone>`. The scheduled task execution time is calculated and executed based on the cron expression in the specified time zone. If you do not specify a time zone, the system time zone of the instance where the scheduled task is run is used by default. For more information about cron expressions, see [Cron expressions](https://help.aliyun.com/document_detail/64769.html). The time zone supports the following three formats:
   *     - Full name of the time zone: such as `Asia/Shanghai` and `America/Los_Angeles`.
   *     - Time zone offset from GMT: such as `GMT+8:00` and `GMT-7:00`. When you use the GMT format, leading zeros are not supported for the hour.
   *     - Time zone abbreviation: only UTC is supported.
   *   For example, to run the command once at 10:15 every day in 2022 in the Asia/Shanghai time zone, use `0 15 10 ? * * 2022 Asia/Shanghai`. To run the command every half hour from 10:00 to 11:30 every day in 2022 in the GMT+8:00 time zone, use `0 0/30 10-11 * * ? 2022 GMT+8:00`. To run the command every 5 minutes from 14:00 to 14:55 every day in October every two years starting from 2022 in the UTC time zone, use `0 0/5 14 * 10 ? 2022/2 UTC`.
   * 
   *     > The minimum specified time interval must be greater than or equal to the timeout period of the scheduled task and no less than 10 seconds.
   */
  frequency?: string;
  /**
   * @remarks
   * The array of ECS instance IDs. Array length: 1 to 100.
   * 
   * If you specify multiple instances and one of the instances does not meet the execution conditions, you must reselect the instances.
   * 
   * You can also apply for a quota increase in Quota Center. The quota name is the maximum number of instances that support command execution.
   * 
   * @example
   * ["i-bp185dy2o3o6neg****"]
   */
  instanceId?: string[];
  /**
   * @remarks
   * Specifies whether to retain the command after it is run. Valid values:
   * 
   * - true: retains the command. You can call the InvokeCommand operation to run the command again. This consumes the quota of Cloud Assistant commands.
   * - false: does not retain the command. The command is automatically deleted after it is run and does not consume the quota of Cloud Assistant commands.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  keepCommand?: boolean;
  /**
   * @remarks
   * The bootstrap program for script execution. It cannot exceed 1 KB in length.
   * 
   * @example
   * python3 -u {{ACS::ScriptFileName|Ext(".py")}}
   */
  launcher?: string;
  /**
   * @remarks
   * The command name. It supports all character sets and can be up to 128 characters in length.
   * 
   * @example
   * testName
   */
  name?: string;
  /**
   * @remarks
   * The Object Storage Service (OSS) delivery configuration for the command execution output.
   * 
   * - Format: `oss://${BucketName}/${Prefix}`. `${BucketName}` is the name of the OSS bucket to which the output is delivered, and `${Prefix}` is the directory prefix to which the output is delivered.
   * 
   * @example
   * oss://testBucket/testPrefix
   */
  ossOutputDelivery?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The key-value pairs of the custom parameters that are passed in when the command is run. This parameter is required when the command contains custom parameters. For example, if the command content is `echo {{name}}`, you can pass in the key-value pair `{"name":"Jack"}` by using the Parameters parameter. The custom parameter automatically replaces the variable value `name` to generate a new command, and `echo Jack` is actually run.
   * 
   * You can specify 0 to 10 custom parameters. Take note of the following items:
   * 
   * - The key cannot be an empty string and can be up to 64 characters in length.
   * - The value can be an empty string.
   * - After the custom parameters and the original command content are Base64-encoded, the size of the Base64-encoded command content cannot exceed 24 KB. You can use the KeepCommand parameter to specify whether to retain the command.
   * - The specified set of custom parameter names must be a subset of the parameter set defined when the command is created. For parameters that are not passed in, you can use empty strings.
   * 
   * Default value: empty. An empty value indicates that this parameter is not specified and the custom parameter feature is disabled.
   * 
   * @example
   * {"name":"Jack", "accessKey":"LTAI*************"}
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
   * - Period: runs the command on a schedule. When this parameter is set to Period, you must also specify the Frequency parameter.
   * - NextRebootOnly: automatically runs the command the next time the instance starts.
   * - EveryReboot: automatically runs the command every time the instance starts.
   * - DryRun: only prechecks the request. The command execution does not take effect. The check items include request parameters, instance execution environment, and Cloud Assistant Agent running status.
   * 
   * Default value:
   * - If you do not specify the Frequency parameter, the default value is Once.
   * - If you specify the Frequency parameter, the value is processed as Period regardless of whether this parameter is set.
   * 
   * Precautions:
   * - You can call the [StopInvocation](https://help.aliyun.com/document_detail/64838.html) operation to stop a pending or scheduled command.
   * - When this parameter is set to Period or EveryReboot, you can call the [DescribeInvocationResults](https://help.aliyun.com/document_detail/64845.html) operation and set IncludeHistory to true to view the historical records of the scheduled command execution.
   * 
   * @example
   * Once
   */
  repeatMode?: string;
  /**
   * @remarks
   * The ID of the resource group to which the command execution belongs. When you specify this parameter:
   * 
   * - If the ECS instance specified by InstanceId belongs to a non-default resource group, the ECS instance must belong to this resource group.
   * 
   * - You can specify this parameter to filter the corresponding command execution results by calling the [DescribeInvocations](https://help.aliyun.com/document_detail/64840.html) or [DescribeInvocationResults](https://help.aliyun.com/document_detail/64845.html) operation.
   * 
   * @example
   * rg-bp67acfmxazb4p****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The array of tags used to filter instances. Array length: 0 to 20. You can run commands in batches on instances that have the same tags without specifying InstanceId.
   */
  resourceTag?: RunCommandRequestResourceTag[];
  /**
   * @remarks
   * The array of tags. Array length: 0 to 20.
   */
  tag?: RunCommandRequestTag[];
  /**
   * @remarks
   * The mode used when the task is stopped, either manually or interrupted by an execution timeout. Valid values:
   * - Process: stops the current script process.
   * - ProcessTree: stops the current process tree, which is the collection of the script process and all its child processes.
   * 
   * @example
   * ProcessTree
   */
  terminationMode?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and does not take effect even if it is specified.
   * 
   * @example
   * true
   */
  timed?: boolean;
  /**
   * @remarks
   * The timeout period for command execution. Unit: seconds.
   * 
   * A timeout occurs when the command cannot be run due to process issues, missing modules, or a missing Cloud Assistant Agent. After a timeout, the command process is forcibly terminated.
   * 
   * Default value: 60.
   * 
   * @example
   * 3600
   */
  timeout?: number;
  /**
   * @remarks
   * The command type. Valid values:
   * 
   * - RunBatScript: Bat commands for Windows instances.
   * - RunPowerShellScript: PowerShell commands for Windows instances.
   * - RunShellScript: Shell commands for Linux instances.
   * 
   * This parameter is required.
   * 
   * @example
   * RunShellScript
   */
  type?: string;
  /**
   * @remarks
   * The username that is used to run the command on the ECS instance. It can be up to 255 characters in length.
   * 
   * - For Linux instances, the command is run by the root user by default.
   * - For Windows instances, the command is run by the System user by default.
   * 
   * You can also specify another existing user on the instance to run the command. Running Cloud Assistant commands as a regular user is more secure. For more information, see [Configure a regular user to run Cloud Assistant commands](https://help.aliyun.com/document_detail/203771.html).
   * 
   * @example
   * test
   */
  username?: string;
  /**
   * @remarks
   * The name of the password for the user that executes the command on the Windows instance. It can be up to 255 characters in length.
   * 
   * If you want to execute the command as a non-default user (not System) on a Windows instance, you must specify both Username and this parameter. To reduce the risk of password leakage, the plaintext password must be hosted in the parameter repository of system operations management. Here, you only need to pass in the name of the password. For more information, see [Encryption parameters](https://help.aliyun.com/document_detail/186828.html) and [Settings for regular users to execute Cloud Assistant commands](https://help.aliyun.com/document_detail/203771.html).
   * 
   * > You do not need to specify this parameter when you use the root user of a Linux instance or the System user of a Windows instance to execute the command.
   * 
   * @example
   * axtSecretPassword
   */
  windowsPasswordName?: string;
  /**
   * @remarks
   * The running directory of the command on the ECS instance. It can be up to 200 characters in length.
   * 
   * Default value:
   * 
   * - For Linux instances, the default directory is the home directory of the root user, which is `/root`.
   * - For Windows instances, the default directory is the directory where the Cloud Assistant Agent process resides, such as `C:\Windows\System32`.
   * 
   * @example
   * /home/user
   */
  workingDir?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      commandContent: 'CommandContent',
      containerId: 'ContainerId',
      containerName: 'ContainerName',
      contentEncoding: 'ContentEncoding',
      description: 'Description',
      enableParameter: 'EnableParameter',
      frequency: 'Frequency',
      instanceId: 'InstanceId',
      keepCommand: 'KeepCommand',
      launcher: 'Launcher',
      name: 'Name',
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
      type: 'Type',
      username: 'Username',
      windowsPasswordName: 'WindowsPasswordName',
      workingDir: 'WorkingDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      commandContent: 'string',
      containerId: 'string',
      containerName: 'string',
      contentEncoding: 'string',
      description: 'string',
      enableParameter: 'boolean',
      frequency: 'string',
      instanceId: { 'type': 'array', 'itemType': 'string' },
      keepCommand: 'boolean',
      launcher: 'string',
      name: 'string',
      ossOutputDelivery: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      parameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      regionId: 'string',
      repeatMode: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourceTag: { 'type': 'array', 'itemType': RunCommandRequestResourceTag },
      tag: { 'type': 'array', 'itemType': RunCommandRequestTag },
      terminationMode: 'string',
      timed: 'boolean',
      timeout: 'number',
      type: 'string',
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

