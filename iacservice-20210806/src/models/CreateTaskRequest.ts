// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTaskRequestGroupInfo extends $dara.Model {
  /**
   * @remarks
   * The group ID.
   * 
   * @example
   * g-5fd38c9b83a86432e2
   */
  groupId?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * p-433aeade5d9167608
   */
  projectId?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'groupId',
      projectId: 'projectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      projectId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateTaskRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key of the task.
   * 
   * @example
   * TestKey
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value of the task.
   * 
   * @example
   * TestValue
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'tagKey',
      tagValue: 'tagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateTaskRequestTaskBackend extends $dara.Model {
  /**
   * @remarks
   * The endpoint information.
   * 
   * @example
   * ss-cn-beijing.aliyuncs.com
   */
  bucketEndpoint?: string;
  /**
   * @remarks
   * The bucket name.
   * 
   * @example
   * iac-runtime-test
   */
  bucketName?: string;
  /**
   * @remarks
   * The object path.
   * 
   * @example
   * /log
   */
  objectPath?: string;
  static names(): { [key: string]: string } {
    return {
      bucketEndpoint: 'bucketEndpoint',
      bucketName: 'bucketName',
      objectPath: 'objectPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketEndpoint: 'string',
      bucketName: 'string',
      objectPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateTaskRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically execute the task. Default value: false.
   * - true: Automatically executes the task (terraform apply) after the preview (terraform plan) is completed, without requiring manual confirmation.
   * - false: Requires manual confirmation to start the execution (terraform apply) after the preview (terraform plan) is completed.
   * 
   * @example
   * false
   */
  autoApply?: boolean;
  /**
   * @remarks
   * Specifies whether to delete the resources after creation. Default value: false.
   * - true: Automatically executes the destroy operation (terraform destroy) after the execution (terraform apply) is completed, without requiring manual confirmation.
   * - false: Performs no operation after the execution (terraform apply) is completed.
   * 
   * @example
   * true
   */
  autoDestroy?: boolean;
  /**
   * @remarks
   * The idempotency token. Format: [0-9a-zA-Z-]{1,64}. Use a UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * a65451293e64979ba7a4b573950217fe
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the task.
   * 
   * @example
   * this is description
   */
  description?: string;
  /**
   * @remarks
   * The task execution engine. Valid values: Terraform and OpenTofu. Default value: Terraform.
   * 
   * @example
   * Terraform
   */
  engineType?: string;
  /**
   * @remarks
   * The project group information.
   */
  groupInfo?: CreateTaskRequestGroupInfo;
  /**
   * @remarks
   * Specifies whether to use a state file. Default value: false. This parameter applies to templates sourced from resource exports. Only one task can use the state file.
   * 
   * @example
   * false
   */
  initModuleState?: boolean;
  /**
   * @remarks
   * The template ID.
   * 
   * This parameter is required.
   * 
   * @example
   * mod-144fff6b316f4eb737e
   */
  moduleId?: string;
  /**
   * @remarks
   * The template version.
   * 
   * This parameter is required.
   * 
   * @example
   * v1
   */
  moduleVersion?: string;
  /**
   * @remarks
   * The task name. The name must meet the following requirements:
   * 
   * - The name must be 2 to 128 characters in length.
   * - The name can contain letters, digits, Chinese characters, hyphens (-), underscores (_), and periods (.). It cannot start or end with a hyphen, underscore, or period.
   * - The name must be unique among the task resources within the current account.
   * 
   * This parameter is required.
   * 
   * @example
   * TaskName
   */
  name?: string;
  /**
   * @remarks
   * The associated parameter sets.
   */
  parameterSetIds?: string[];
  /**
   * @remarks
   * The list of resource protection policies.
   */
  protectionStrategy?: string[];
  /**
   * @remarks
   * The RAM role. The system assumes this role to execute the template when a new job is triggered. This parameter is required when the job trigger method is not manual.
   * 
   * @example
   * RoleName
   */
  ramRole?: string;
  /**
   * @remarks
   * Specifies whether to skip enum value validation. Default value: false.
   * 
   * @example
   * true
   */
  skipPropertyValidation?: boolean;
  /**
   * @remarks
   * Specifies whether to skip region validation. Valid values:
   * - true: Skips the validation.
   * - false: Does not skip the validation.
   */
  skipRegionValidation?: boolean;
  /**
   * @remarks
   * The list of tags for the task.
   */
  tags?: CreateTaskRequestTags[];
  /**
   * @remarks
   * The task backend configuration. After this parameter is configured, the runtime log information is saved to the specified Object Storage Service (OSS) bucket.
   */
  taskBackend?: CreateTaskRequestTaskBackend;
  /**
   * @remarks
   * The Terraform provider version. You can call the **ListTerraformProviderVersions** operation to query the supported versions.
   * 
   * @example
   * 1.248.0
   */
  terraformProviderVersion?: string;
  /**
   * @remarks
   * The Terraform version. You can call the **ListAvailableTerraformVersions** operation to query the supported versions. Default value: 1.5.7.
   * 
   * @example
   * 1.5.7
   */
  terraformVersion?: string;
  /**
   * @remarks
   * The job trigger method. Valid values:
   * - Manual: Manual trigger. This is the default value.
   * - NewVersion: Triggered when a new version of the template is published.
   * - ParameterSetUpdated: Triggered when the parameter content of the parameter set or the association relationship of the parameter set changes.
   * - Auto: Automatically triggered when a property of the task itself changes, such as task creation, execution version, or job trigger policy (when changed from other values to Auto).
   * 
   * The **ramRole** parameter is required when the trigger method is not Manual.
   * 
   * @example
   * Manual
   */
  triggerStrategy?: string;
  static names(): { [key: string]: string } {
    return {
      autoApply: 'autoApply',
      autoDestroy: 'autoDestroy',
      clientToken: 'clientToken',
      description: 'description',
      engineType: 'engineType',
      groupInfo: 'groupInfo',
      initModuleState: 'initModuleState',
      moduleId: 'moduleId',
      moduleVersion: 'moduleVersion',
      name: 'name',
      parameterSetIds: 'parameterSetIds',
      protectionStrategy: 'protectionStrategy',
      ramRole: 'ramRole',
      skipPropertyValidation: 'skipPropertyValidation',
      skipRegionValidation: 'skipRegionValidation',
      tags: 'tags',
      taskBackend: 'taskBackend',
      terraformProviderVersion: 'terraformProviderVersion',
      terraformVersion: 'terraformVersion',
      triggerStrategy: 'triggerStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoApply: 'boolean',
      autoDestroy: 'boolean',
      clientToken: 'string',
      description: 'string',
      engineType: 'string',
      groupInfo: CreateTaskRequestGroupInfo,
      initModuleState: 'boolean',
      moduleId: 'string',
      moduleVersion: 'string',
      name: 'string',
      parameterSetIds: { 'type': 'array', 'itemType': 'string' },
      protectionStrategy: { 'type': 'array', 'itemType': 'string' },
      ramRole: 'string',
      skipPropertyValidation: 'boolean',
      skipRegionValidation: 'boolean',
      tags: { 'type': 'array', 'itemType': CreateTaskRequestTags },
      taskBackend: CreateTaskRequestTaskBackend,
      terraformProviderVersion: 'string',
      terraformVersion: 'string',
      triggerStrategy: 'string',
    };
  }

  validate() {
    if(this.groupInfo && typeof (this.groupInfo as any).validate === 'function') {
      (this.groupInfo as any).validate();
    }
    if(Array.isArray(this.parameterSetIds)) {
      $dara.Model.validateArray(this.parameterSetIds);
    }
    if(Array.isArray(this.protectionStrategy)) {
      $dara.Model.validateArray(this.protectionStrategy);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(this.taskBackend && typeof (this.taskBackend as any).validate === 'function') {
      (this.taskBackend as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

