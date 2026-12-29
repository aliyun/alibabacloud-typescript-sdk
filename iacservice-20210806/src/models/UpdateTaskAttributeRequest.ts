// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskAttributeRequestGroupInfo extends $dara.Model {
  /**
   * @remarks
   * The group ID.
   * 
   * @example
   * g-433aead7560571e66e31274ffd3
   */
  groupId?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * p-433aead75605713865c386cb9d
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

export class UpdateTaskAttributeRequestTags extends $dara.Model {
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

export class UpdateTaskAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically execute the task. Default value: false.
   * - true: Automatically executes the task (terraform apply) after the preview (terraform plan) is completed, without requiring manual confirmation.
   * - false: Requires manual confirmation to start the execution (terraform apply) after the preview (terraform plan) is completed.
   * 
   * @example
   * true
   */
  autoApply?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically destroy resources after creation. Default value: false.
   * - true: Automatically executes the destroy operation (terraform destroy) after the execution (terraform apply) is completed, without requiring manual confirmation.
   * - false: Performs no operation after the execution (terraform apply) is completed.
   * 
   * @example
   * true
   */
  autoDestroy?: boolean;
  /**
   * @remarks
   * The idempotency token. Format: [0-9a-zA-Z-]{1,64}. A UUID is recommended.
   * 
   * This parameter is required.
   * 
   * @example
   * a65451293e64979ba7a4b573950217fe
   */
  clientToken?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * this is description
   */
  description?: string;
  /**
   * @remarks
   * The task execution engine. If this parameter is omitted, the original value is retained. The engine cannot be switched after the task is created.
   * 
   * @example
   * Terraform
   */
  engineType?: string;
  /**
   * @remarks
   * The project group information.
   */
  groupInfo?: UpdateTaskAttributeRequestGroupInfo;
  /**
   * @remarks
   * Specifies whether to use a state file. Default value: false. This parameter applies when the template is sourced from resource export. Only one task can use the state file.
   * 
   * @example
   * false
   */
  initModuleState?: boolean;
  /**
   * @remarks
   * The template version.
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
   * - The name can contain uppercase and lowercase letters, digits, Chinese characters, hyphens (-), underscores (_), and periods (.). It cannot start or end with a hyphen, underscore, or period.
   * - The name must be unique among the tasks within the current account.
   * 
   * @example
   * TaskName
   */
  name?: string;
  /**
   * @remarks
   * The list of resource protection policies.
   */
  protectionStrategy?: string[];
  /**
   * @remarks
   * The Resource Access Management (RAM) role. The system assumes this role to execute the template when a new job is triggered. This parameter is required when the job trigger method is not manual.
   * 
   * @example
   * role
   */
  ramRole?: string;
  /**
   * @remarks
   * Specifies whether to skip enumeration value validation. Default value: false.
   * 
   * @example
   * false
   */
  skipPropertyValidation?: boolean;
  /**
   * @remarks
   * Specifies whether to skip region validation. A value of true indicates that region validation is skipped. A value of false indicates that region validation is not skipped.
   */
  skipRegionValidation?: boolean;
  /**
   * @remarks
   * The list of tags for the task.
   */
  tags?: UpdateTaskAttributeRequestTags[];
  /**
   * @remarks
   * The Terraform provider version. You can call the **ListTerraformProviderVersions** operation to query the list of supported versions.
   * 
   * @example
   * 1.248.0
   */
  terraformProviderVersion?: string;
  /**
   * @remarks
   * The Terraform version. You can call the **ListAvailableTerraformVersions** operation to query the list of supported versions. Default value: 1.5.7.
   * 
   * @example
   * 1.5.7
   */
  terraformVersion?: string;
  /**
   * @remarks
   * The job trigger method. Valid values:
   * 
   * - Manual: Manual trigger. This is the default value.
   * - NewVersion: Triggered when a new version of the template is published.
   * - ParameterSetUpdated: Triggered when the parameter content of the parameter set or the association of the parameter set changes.
   * - Auto: Automatically triggered when a property of the node itself changes, such as creating a node, executing a version, or changing the job trigger policy to Auto.
   * 
   * The **ramRole** parameter is required when the trigger method is not manual.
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
      moduleVersion: 'moduleVersion',
      name: 'name',
      protectionStrategy: 'protectionStrategy',
      ramRole: 'ramRole',
      skipPropertyValidation: 'skipPropertyValidation',
      skipRegionValidation: 'skipRegionValidation',
      tags: 'tags',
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
      groupInfo: UpdateTaskAttributeRequestGroupInfo,
      initModuleState: 'boolean',
      moduleVersion: 'string',
      name: 'string',
      protectionStrategy: { 'type': 'array', 'itemType': 'string' },
      ramRole: 'string',
      skipPropertyValidation: 'boolean',
      skipRegionValidation: 'boolean',
      tags: { 'type': 'array', 'itemType': UpdateTaskAttributeRequestTags },
      terraformProviderVersion: 'string',
      terraformVersion: 'string',
      triggerStrategy: 'string',
    };
  }

  validate() {
    if(this.groupInfo && typeof (this.groupInfo as any).validate === 'function') {
      (this.groupInfo as any).validate();
    }
    if(Array.isArray(this.protectionStrategy)) {
      $dara.Model.validateArray(this.protectionStrategy);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

