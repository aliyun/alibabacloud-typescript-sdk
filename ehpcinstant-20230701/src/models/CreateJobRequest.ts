// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateJobRequestDependencyPolicyJobDependency extends $dara.Model {
  /**
   * @remarks
   * The job ID.
   * 
   * This parameter is required.
   * 
   * @example
   * job-bjxxxxxxxxxxxx
   */
  jobId?: string;
  /**
   * @remarks
   * The dependency type. Valid values:
   * 
   * - AfterSucceeded: All child jobs of the dependent job or array job run successfully (the exit code is 0).
   * - AfterFailed: Any child job of the dependent job or array job fails (the exit code is not 0).
   * - AfterAny: The dependent job finishes running (succeeds or fails).
   * - AfterCorresponding: The corresponding child job of the dependent array job runs successfully (the exit code is 0).
   * 
   * Default value: AfterSucceeded.
   * 
   * @example
   * AfterSucceeded
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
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

export class CreateJobRequestDependencyPolicy extends $dara.Model {
  /**
   * @remarks
   * The job dependencies. A maximum of 10 dependencies are supported.
   */
  jobDependency?: CreateJobRequestDependencyPolicyJobDependency[];
  static names(): { [key: string]: string } {
    return {
      jobDependency: 'JobDependency',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobDependency: { 'type': 'array', 'itemType': CreateJobRequestDependencyPolicyJobDependency },
    };
  }

  validate() {
    if(Array.isArray(this.jobDependency)) {
      $dara.Model.validateArray(this.jobDependency);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestDeploymentPolicyNetwork extends $dara.Model {
  /**
   * @remarks
   * Specifies whether resource scheduling is restricted to the specified vSwitches. Default value: false.
   * 
   * @example
   * true
   */
  enableENIMapping?: boolean;
  /**
   * @remarks
   * Specifies whether to assign a public IP address to the job. Valid values:
   * - true: Assigns a public IP address.
   * - false: Does not assign a public IP address.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  enableExternalIpAddress?: boolean;
  /**
   * @remarks
   * The VPC connection ID.
   * 
   * @example
   * vc-xxx
   */
  vpcConnectionId?: string;
  /**
   * @remarks
   * The vSwitch array.
   */
  vswitch?: string[];
  static names(): { [key: string]: string } {
    return {
      enableENIMapping: 'EnableENIMapping',
      enableExternalIpAddress: 'EnableExternalIpAddress',
      vpcConnectionId: 'VpcConnectionId',
      vswitch: 'Vswitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableENIMapping: 'boolean',
      enableExternalIpAddress: 'boolean',
      vpcConnectionId: 'string',
      vswitch: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.vswitch)) {
      $dara.Model.validateArray(this.vswitch);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestDeploymentPolicyTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the job. If you specify this parameter, it cannot be an empty string. It can be up to 128 characters in length and cannot start with aliyun or acs:. It cannot contain http:// or https://.
   * 
   * This parameter is required.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the job. If you specify this parameter, it can be an empty string. It can be up to 128 characters in length and cannot contain http:// or https://.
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

export class CreateJobRequestDeploymentPolicy extends $dara.Model {
  /**
   * @remarks
   * The resource type. Valid values:
   * - Standard: Standard.
   * - Dedicated: Dedicated. You must be added to the whitelist to use this type.
   * - Economic: Economic. You must be added to the whitelist to use this type.
   * 
   * @example
   * Dedicated
   */
  allocationSpec?: string;
  /**
   * @remarks
   * The computing power level. This parameter is valid only when the resource type is economy. Valid values:
   * - General: General-purpose.
   * - Performance: Performance.
   * 
   * Default value: General.
   * 
   * @example
   * General
   */
  level?: string;
  /**
   * @remarks
   * The network configuration information.
   */
  network?: CreateJobRequestDeploymentPolicyNetwork;
  /**
   * @remarks
   * The resource pool of the job.
   * 
   * @example
   * compute
   */
  pool?: string;
  /**
   * @remarks
   * The priority of the job. A larger value indicates a higher scheduling priority. Valid values: 1 to 100.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The tag information of the job. A maximum of 20 tags are supported.
   */
  tag?: CreateJobRequestDeploymentPolicyTag[];
  static names(): { [key: string]: string } {
    return {
      allocationSpec: 'AllocationSpec',
      level: 'Level',
      network: 'Network',
      pool: 'Pool',
      priority: 'Priority',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allocationSpec: 'string',
      level: 'string',
      network: CreateJobRequestDeploymentPolicyNetwork,
      pool: 'string',
      priority: 'number',
      tag: { 'type': 'array', 'itemType': CreateJobRequestDeploymentPolicyTag },
    };
  }

  validate() {
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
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

export class CreateJobRequestSecurityPolicyFireWallPolicy extends $dara.Model {
  /**
   * @remarks
   * The firewall policy array.
   */
  firewallPolicyIds?: string[];
  static names(): { [key: string]: string } {
    return {
      firewallPolicyIds: 'FirewallPolicyIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firewallPolicyIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.firewallPolicyIds)) {
      $dara.Model.validateArray(this.firewallPolicyIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestSecurityPolicySecurityGroup extends $dara.Model {
  /**
   * @remarks
   * The array of security group IDs.
   */
  securityGroupIds?: string[];
  static names(): { [key: string]: string } {
    return {
      securityGroupIds: 'SecurityGroupIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestSecurityPolicy extends $dara.Model {
  /**
   * @remarks
   * The firewall policy.
   */
  fireWallPolicy?: CreateJobRequestSecurityPolicyFireWallPolicy;
  /**
   * @remarks
   * The security group.
   */
  securityGroup?: CreateJobRequestSecurityPolicySecurityGroup;
  static names(): { [key: string]: string } {
    return {
      fireWallPolicy: 'FireWallPolicy',
      securityGroup: 'SecurityGroup',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fireWallPolicy: CreateJobRequestSecurityPolicyFireWallPolicy,
      securityGroup: CreateJobRequestSecurityPolicySecurityGroup,
    };
  }

  validate() {
    if(this.fireWallPolicy && typeof (this.fireWallPolicy as any).validate === 'function') {
      (this.fireWallPolicy as any).validate();
    }
    if(this.securityGroup && typeof (this.securityGroup as any).validate === 'function') {
      (this.securityGroup as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksExecutorPolicyArraySpec extends $dara.Model {
  /**
   * @remarks
   * The end value of the array job index. Valid values: 0 to 4999. The value must be greater than or equal to IndexStart.
   * 
   * @example
   * 9
   */
  indexEnd?: number;
  /**
   * @remarks
   * The start value of the array job index. Valid values: 0 to 4999.
   * 
   * @example
   * 0
   */
  indexStart?: number;
  /**
   * @remarks
   * The step of the array job index.
   * > If the array job attributes are IndexStart=1, IndexEnd=5, and IndexStep=2, the array job contains three sub-jobs with index values of 1, 3, and 5. User business programs can access these values through environment variables.
   * 
   * @example
   * 1
   */
  indexStep?: number;
  static names(): { [key: string]: string } {
    return {
      indexEnd: 'IndexEnd',
      indexStart: 'IndexStart',
      indexStep: 'IndexStep',
    };
  }

  static types(): { [key: string]: any } {
    return {
      indexEnd: 'number',
      indexStart: 'number',
      indexStep: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksExecutorPolicy extends $dara.Model {
  /**
   * @remarks
   * The details of the array job. The index values of sub-jobs are passed to the runtime environment through environment variables and can be referenced by user business programs. The environment variables include:
   * - EHPC_JOB_NAME: The name of the job, corresponding to the JobName parameter.
   * - EHPC_JOB_ID: The ID of the job.
   * - EHPC_TASK_NAME: The name of the task, corresponding to the TaskName parameter.
   * - EHPC_EXECUTOR_ID: The ID of the execution unit.
   * - EHPC_ARRAY_TASK_ID: The index value of the sub-job.
   * - EHPC_ARRAY_TASK_COUNT: The total number of sub-jobs.
   * - EHPC_ARRAY_TASK_MAX: The maximum index value of the sub-job, corresponding to the IndexStart parameter.
   * - EHPC_ARRAY_TASK_MIN: The minimum index value of the sub-job, corresponding to the IndexEnd parameter.
   * - EHPC_ARRAY_TASK_STEP: The index step of the sub-job, corresponding to the IndexStep parameter.
   */
  arraySpec?: CreateJobRequestTasksExecutorPolicyArraySpec;
  /**
   * @remarks
   * The maximum number of nodes for the job execution.
   * > The value must follow the formula: MaxCount = (IndexEnd - IndexStart) / IndexStep + 1.
   * 
   * @example
   * 1
   */
  maxCount?: number;
  static names(): { [key: string]: string } {
    return {
      arraySpec: 'ArraySpec',
      maxCount: 'MaxCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arraySpec: CreateJobRequestTasksExecutorPolicyArraySpec,
      maxCount: 'number',
    };
  }

  validate() {
    if(this.arraySpec && typeof (this.arraySpec as any).validate === 'function') {
      (this.arraySpec as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecResourceDisks extends $dara.Model {
  /**
   * @remarks
   * The size of the cloud disk. Unit: GiB.
   * 
   * @example
   * 40
   */
  size?: number;
  /**
   * @remarks
   * The type of the cloud disk. Only System is supported, which indicates a system cloud disk.
   * 
   * @example
   * System
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      size: 'Size',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      size: 'number',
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

export class CreateJobRequestTasksTaskSpecResource extends $dara.Model {
  /**
   * @remarks
   * The number of CPUs in the runtime environment.
   * 
   * @example
   * 2
   */
  cores?: number;
  /**
   * @remarks
   * The cloud disk array.
   */
  disks?: CreateJobRequestTasksTaskSpecResourceDisks[];
  /**
   * @remarks
   * Specifies whether to enable hyper-threading in the runtime environment. Default value: true.
   * 
   * @example
   * true
   */
  enableHT?: boolean;
  /**
   * @remarks
   * The hostname prefix of the runtime environment. Limits:
   * 
   * - Periods (.) and hyphens (-) cannot be used as the first or last character, and cannot be used consecutively.
   * - Windows environment: The length cannot exceed 10 characters. Periods (.) are not supported, and the prefix cannot contain only digits. It can contain uppercase and lowercase letters, digits, and hyphens (-).
   * - Linux environment: The length cannot exceed 32 characters. Multiple periods (.) are supported. The string is divided into segments by periods, and each segment can contain uppercase and lowercase letters, digits, and hyphens (-).
   * 
   * @example
   * compute
   */
  hostNamePrefix?: string;
  /**
   * @remarks
   * The instance types of the runtime environment. A maximum of 5 instance types are supported.
   */
  instanceTypes?: string[];
  /**
   * @remarks
   * The memory size of the runtime environment. Unit: GiB.
   * 
   * @example
   * 4
   */
  memory?: number;
  static names(): { [key: string]: string } {
    return {
      cores: 'Cores',
      disks: 'Disks',
      enableHT: 'EnableHT',
      hostNamePrefix: 'HostNamePrefix',
      instanceTypes: 'InstanceTypes',
      memory: 'Memory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cores: 'number',
      disks: { 'type': 'array', 'itemType': CreateJobRequestTasksTaskSpecResourceDisks },
      enableHT: 'boolean',
      hostNamePrefix: 'string',
      instanceTypes: { 'type': 'array', 'itemType': 'string' },
      memory: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.disks)) {
      $dara.Model.validateArray(this.disks);
    }
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecRetryPolicyExitCodeActions extends $dara.Model {
  /**
   * @remarks
   * The next action of the task. Valid values:
   * 
   * - Retry: The job starts a new retry when the specified exit code is matched.
   * 
   * - Exit: The job exits when the specified exit code is matched.
   * 
   * This parameter is required.
   * 
   * @example
   * Retry
   */
  action?: string;
  /**
   * @remarks
   * The exit code of the task. It is used together with Action to form the job retry rule. Valid values: 0 to 255.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  exitCode?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      exitCode: 'ExitCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      exitCode: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecRetryPolicy extends $dara.Model {
  /**
   * @remarks
   * The retry rules. A maximum of 10 retry rules are supported.
   */
  exitCodeActions?: CreateJobRequestTasksTaskSpecRetryPolicyExitCodeActions[];
  /**
   * @remarks
   * The number of retries. Valid values: 1 to 10. Default value: 3.
   * 
   * @example
   * 5
   */
  retryCount?: number;
  static names(): { [key: string]: string } {
    return {
      exitCodeActions: 'ExitCodeActions',
      retryCount: 'RetryCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exitCodeActions: { 'type': 'array', 'itemType': CreateJobRequestTasksTaskSpecRetryPolicyExitCodeActions },
      retryCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.exitCodeActions)) {
      $dara.Model.validateArray(this.exitCodeActions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecTaskExecutorContainerEnvironmentVars extends $dara.Model {
  /**
   * @remarks
   * The name of the environment variable. The name must be 1 to 128 characters in length and can contain letters, digits, and underscores (_). It cannot start with a digit.
   * 
   * @example
   * PATH
   */
  name?: string;
  /**
   * @remarks
   * The value of the environment variable. The value can be 0 to 256 characters in length.
   * 
   * @example
   * /usr/local/bin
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

export class CreateJobRequestTasksTaskSpecTaskExecutorContainer extends $dara.Model {
  /**
   * @remarks
   * The ID of the container application.
   * 
   * @example
   * ci-vm-32k6LXAi3cOG
   */
  appId?: string;
  /**
   * @remarks
   * The arguments for the container startup command. A maximum of 10 arguments are supported.
   */
  arg?: string[];
  /**
   * @remarks
   * The list of startup commands for the container. A maximum of 20 commands are supported, and each command can be up to 256 characters in length.    
   * > 1. If a startup command contains spaces (for example, `sleep 60s`), pass the parameter in JSON format as `["sleep", "60s"]`.
   * > 2. If the startup command is complex, you can combine `Command: ["/bin/bash"]` and `Arg:["-c", "<customized command>"]`. `<customized command>` is a custom command combination defined by the user and can contain spaces and other characters.
   */
  command?: string[];
  /**
   * @remarks
   * The environment variables of the container. A maximum of 20 environment variables are supported.
   */
  environmentVars?: CreateJobRequestTasksTaskSpecTaskExecutorContainerEnvironmentVars[];
  /**
   * @remarks
   * Specifies the GPU driver version.
   * 
   * @example
   * tesla=535
   */
  gpuDriverVersion?: string;
  /**
   * @remarks
   * The container image.
   * 
   * This parameter is required.
   * 
   * @example
   * registry-vpc.cn-hangzhou.aliyuncs.com/ehpc/hpl:latest
   */
  image?: string;
  /**
   * @remarks
   * The list of mount parameters for the self-managed image registry. The parameters are in key-value pair format and passed in JSON.
   * 
   * - Sample format: {"ImageRegistryType":"https","ImageRegistryServer":"xxx","ImageRegistryUserName":"xxx","ImageRegistryPassword":"xxx"}
   * 
   * @example
   * {"ImageRegistryType":"https","ImageRegistryServer":"xxx","ImageRegistryUserName":"xxx","ImageRegistryPassword":"xxx"}
   */
  imageRegistryOptions?: string;
  /**
   * @remarks
   * Specifies whether to run the container in privileged mode. Default value: false.
   * 
   * @example
   * true
   */
  privileged?: boolean;
  /**
   * @remarks
   * The working directory of the container.
   * 
   * @example
   * /usr/local/
   */
  workingDir?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      arg: 'Arg',
      command: 'Command',
      environmentVars: 'EnvironmentVars',
      gpuDriverVersion: 'GpuDriverVersion',
      image: 'Image',
      imageRegistryOptions: 'ImageRegistryOptions',
      privileged: 'Privileged',
      workingDir: 'WorkingDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      arg: { 'type': 'array', 'itemType': 'string' },
      command: { 'type': 'array', 'itemType': 'string' },
      environmentVars: { 'type': 'array', 'itemType': CreateJobRequestTasksTaskSpecTaskExecutorContainerEnvironmentVars },
      gpuDriverVersion: 'string',
      image: 'string',
      imageRegistryOptions: 'string',
      privileged: 'boolean',
      workingDir: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.arg)) {
      $dara.Model.validateArray(this.arg);
    }
    if(Array.isArray(this.command)) {
      $dara.Model.validateArray(this.command);
    }
    if(Array.isArray(this.environmentVars)) {
      $dara.Model.validateArray(this.environmentVars);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecTaskExecutorVMEnvironmentVars extends $dara.Model {
  /**
   * @remarks
   * The name of the environment variable.
   * 
   * @example
   * PATH
   */
  name?: string;
  /**
   * @remarks
   * The value of the environment variable.
   * 
   * @example
   * /usr/local/bin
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

export class CreateJobRequestTasksTaskSpecTaskExecutorVM extends $dara.Model {
  /**
   * @remarks
   * The ID of the VM application.
   * 
   * @example
   * ci-vm-9jc58Pm5Leky
   */
  appId?: string;
  /**
   * @remarks
   * The environment variables of the VM.
   */
  environmentVars?: CreateJobRequestTasksTaskSpecTaskExecutorVMEnvironmentVars[];
  /**
   * @remarks
   * The ID of the image.
   * 
   * This parameter is required.
   * 
   * @example
   * m-xxxx
   */
  image?: string;
  /**
   * @remarks
   * The logon password for the VM environment. The password must be 8 to 30 characters in length and must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters. Special characters include:
   * 
   * `~!@#$%^&*-_+=|{}[]:;\"<>,.?/
   * In a Windows environment, the password cannot start with a forward slash (/).
   * 
   * > If you specify the Password parameter, use HTTPS to send the request to prevent password leaks.
   * 
   * @example
   * EHPC@1234
   */
  password?: string;
  /**
   * @remarks
   * The pre-processing script. The script must be Base64-encoded.
   * 
   * @example
   * ZWNobyBoZWxsbyBlY3Mh
   */
  prologScript?: string;
  /**
   * @remarks
   * The job execution script. The script must be Base64-encoded.
   * 
   * @example
   * ZWNobyBoZWxsbyBlY3Mh
   */
  script?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      environmentVars: 'EnvironmentVars',
      image: 'Image',
      password: 'Password',
      prologScript: 'PrologScript',
      script: 'Script',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      environmentVars: { 'type': 'array', 'itemType': CreateJobRequestTasksTaskSpecTaskExecutorVMEnvironmentVars },
      image: 'string',
      password: 'string',
      prologScript: 'string',
      script: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.environmentVars)) {
      $dara.Model.validateArray(this.environmentVars);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecTaskExecutor extends $dara.Model {
  /**
   * @remarks
   * The container environment.
   */
  container?: CreateJobRequestTasksTaskSpecTaskExecutorContainer;
  /**
   * @remarks
   * The virtual machine (VM) environment.
   */
  VM?: CreateJobRequestTasksTaskSpecTaskExecutorVM;
  static names(): { [key: string]: string } {
    return {
      container: 'Container',
      VM: 'VM',
    };
  }

  static types(): { [key: string]: any } {
    return {
      container: CreateJobRequestTasksTaskSpecTaskExecutorContainer,
      VM: CreateJobRequestTasksTaskSpecTaskExecutorVM,
    };
  }

  validate() {
    if(this.container && typeof (this.container as any).validate === 'function') {
      (this.container as any).validate();
    }
    if(this.VM && typeof (this.VM as any).validate === 'function') {
      (this.VM as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpecVolumeMount extends $dara.Model {
  /**
   * @remarks
   * The list of mount parameters for the data volume. The parameters are in key-value pair format and passed in JSON.
   * - Sample format for mounting a NAS file system: {"server":"xxxxx-xxxxx.cn-heyuan.nas.aliyuncs.com","vers":"3","path":"/data","options":"nolock,tcp,noresvport"}
   * > server indicates the mount target address of the NAS file system. path indicates the subdirectory under the NAS path, which must start with a forward slash (/) and already exist. vers indicates the NFS protocol version used to mount the NAS file system. v3 is recommended. options indicates the custom parameters used when mounting the NAS file system, in the format of "xxx,xxx,xxx".
   * 
   * - Sample format for mounting an OSS bucket: {"bucket":"xxxxx", "url":"oss-cn-heyuan-internal.aliyuncs.com","path":"/data","akId":"xxxxx","akSecret":"xxxxx"}
   * > bucket indicates the name of the OSS bucket. url indicates the endpoint of the OSS bucket. You can log on to the OSS console and obtain the endpoint on the Overview page of the bucket. path indicates the directory structure relative to the root directory of the bucket when mounting. The default value is /, and the directory must already exist. akId indicates the AccessKey ID used for direct authorization. akSecret indicates the AccessKey secret used for direct authorization.
   * 
   * @example
   * {"server":"xxxxx-xxxxx.cn-heyuan.nas.aliyuncs.com","vers":"3","path":"/data","options":"nolock,tcp,noresvport"}
   */
  mountOptions?: string;
  /**
   * @remarks
   * The directory where the data volume is mounted to the task.
   * 
   * > The content in the mount directory is directly overwritten by the content of the volume. Use this parameter with caution.
   * 
   * @example
   * /mnt
   */
  mountPath?: string;
  /**
   * @remarks
   * Specifies whether the data volume is read-only. Default value: false.
   * 
   * @example
   * false
   */
  readOnly?: boolean;
  /**
   * @remarks
   * The type of the data volume. Valid values:
   * - alicloud/nas: Mounts a NAS file system.
   * - alicloud/oss: Mounts an OSS bucket.
   * 
   * @example
   * alicloud/nas
   */
  volumeDriver?: string;
  static names(): { [key: string]: string } {
    return {
      mountOptions: 'MountOptions',
      mountPath: 'MountPath',
      readOnly: 'ReadOnly',
      volumeDriver: 'VolumeDriver',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mountOptions: 'string',
      mountPath: 'string',
      readOnly: 'boolean',
      volumeDriver: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasksTaskSpec extends $dara.Model {
  /**
   * @remarks
   * The list of dataset IDs.
   */
  datasetIds?: string[];
  /**
   * @remarks
   * The resource information of the runtime environment.
   */
  resource?: CreateJobRequestTasksTaskSpecResource;
  /**
   * @remarks
   * The retry policy of the task.
   */
  retryPolicy?: CreateJobRequestTasksTaskSpecRetryPolicy;
  /**
   * @remarks
   * The execution configuration of the task.
   * 
   * This parameter is required.
   */
  taskExecutor?: CreateJobRequestTasksTaskSpecTaskExecutor[];
  /**
   * @remarks
   * The list of data volumes mounted to the task. A maximum of 10 data volumes are supported.
   */
  volumeMount?: CreateJobRequestTasksTaskSpecVolumeMount[];
  static names(): { [key: string]: string } {
    return {
      datasetIds: 'DatasetIds',
      resource: 'Resource',
      retryPolicy: 'RetryPolicy',
      taskExecutor: 'TaskExecutor',
      volumeMount: 'VolumeMount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      datasetIds: { 'type': 'array', 'itemType': 'string' },
      resource: CreateJobRequestTasksTaskSpecResource,
      retryPolicy: CreateJobRequestTasksTaskSpecRetryPolicy,
      taskExecutor: { 'type': 'array', 'itemType': CreateJobRequestTasksTaskSpecTaskExecutor },
      volumeMount: { 'type': 'array', 'itemType': CreateJobRequestTasksTaskSpecVolumeMount },
    };
  }

  validate() {
    if(Array.isArray(this.datasetIds)) {
      $dara.Model.validateArray(this.datasetIds);
    }
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    if(this.retryPolicy && typeof (this.retryPolicy as any).validate === 'function') {
      (this.retryPolicy as any).validate();
    }
    if(Array.isArray(this.taskExecutor)) {
      $dara.Model.validateArray(this.taskExecutor);
    }
    if(Array.isArray(this.volumeMount)) {
      $dara.Model.validateArray(this.volumeMount);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequestTasks extends $dara.Model {
  /**
   * @remarks
   * The execution policy of the task.
   */
  executorPolicy?: CreateJobRequestTasksExecutorPolicy;
  /**
   * @remarks
   * The name of the task. The name must be 2 to 32 characters in length and can contain letters, Chinese characters, and digits. It can also contain hyphens (-) and underscores (_).
   * 
   * @example
   * task0
   */
  taskName?: string;
  /**
   * @remarks
   * The details of the task specifications.
   */
  taskSpec?: CreateJobRequestTasksTaskSpec;
  /**
   * @remarks
   * Specifies whether the job runs for a long time. Valid values:
   * - true: The job is a background service job.
   * - false: The job is a batch job.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  taskSustainable?: boolean;
  static names(): { [key: string]: string } {
    return {
      executorPolicy: 'ExecutorPolicy',
      taskName: 'TaskName',
      taskSpec: 'TaskSpec',
      taskSustainable: 'TaskSustainable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executorPolicy: CreateJobRequestTasksExecutorPolicy,
      taskName: 'string',
      taskSpec: CreateJobRequestTasksTaskSpec,
      taskSustainable: 'boolean',
    };
  }

  validate() {
    if(this.executorPolicy && typeof (this.executorPolicy as any).validate === 'function') {
      (this.executorPolicy as any).validate();
    }
    if(this.taskSpec && typeof (this.taskSpec as any).validate === 'function') {
      (this.taskSpec as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateJobRequest extends $dara.Model {
  /**
   * @remarks
   * The dependency policy.
   */
  dependencyPolicy?: CreateJobRequestDependencyPolicy;
  /**
   * @remarks
   * The resource deployment policy.
   */
  deploymentPolicy?: CreateJobRequestDeploymentPolicy;
  /**
   * @remarks
   * The description of the job.
   * 
   * @example
   * Demo
   */
  jobDescription?: string;
  /**
   * @remarks
   * The name of the job. The name must be 2 to 64 characters in length and can contain letters, Chinese characters, and digits. It can also contain hyphens (-) and underscores (_).
   * 
   * This parameter is required.
   * 
   * @example
   * testjob
   */
  jobName?: string;
  jobScheduler?: string;
  /**
   * @remarks
   * The job template ID.
   * 
   * @example
   * jt-xxxx
   */
  jobTemplateId?: string;
  /**
   * @remarks
   * The security policy.
   */
  securityPolicy?: CreateJobRequestSecurityPolicy;
  /**
   * @remarks
   * The list of tasks. Only one task is supported.
   * 
   * This parameter is required.
   */
  tasks?: CreateJobRequestTasks[];
  static names(): { [key: string]: string } {
    return {
      dependencyPolicy: 'DependencyPolicy',
      deploymentPolicy: 'DeploymentPolicy',
      jobDescription: 'JobDescription',
      jobName: 'JobName',
      jobScheduler: 'JobScheduler',
      jobTemplateId: 'JobTemplateId',
      securityPolicy: 'SecurityPolicy',
      tasks: 'Tasks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dependencyPolicy: CreateJobRequestDependencyPolicy,
      deploymentPolicy: CreateJobRequestDeploymentPolicy,
      jobDescription: 'string',
      jobName: 'string',
      jobScheduler: 'string',
      jobTemplateId: 'string',
      securityPolicy: CreateJobRequestSecurityPolicy,
      tasks: { 'type': 'array', 'itemType': CreateJobRequestTasks },
    };
  }

  validate() {
    if(this.dependencyPolicy && typeof (this.dependencyPolicy as any).validate === 'function') {
      (this.dependencyPolicy as any).validate();
    }
    if(this.deploymentPolicy && typeof (this.deploymentPolicy as any).validate === 'function') {
      (this.deploymentPolicy as any).validate();
    }
    if(this.securityPolicy && typeof (this.securityPolicy as any).validate === 'function') {
      (this.securityPolicy as any).validate();
    }
    if(Array.isArray(this.tasks)) {
      $dara.Model.validateArray(this.tasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

