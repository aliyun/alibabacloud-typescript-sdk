// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCloudPermissionTemplateRequestApplicableScope extends $dara.Model {
  /**
   * @remarks
   * The list of group IDs.
   * 
   * @example
   * ["group_d6sbsusdfa4h66ec3il7yxxxx"]
   */
  groupIds?: string[];
  /**
   * @remarks
   * The list of organizational unit IDs.
   * 
   * @example
   * ["ou_d6sbsuudfgf4h66ec3il7yxxxx"]
   */
  organizationalUnitIds?: string[];
  /**
   * @remarks
   * The type of the application scope. Valid values: global and custom.
   * 
   * @example
   * global
   */
  scopeType?: string;
  /**
   * @remarks
   * The list of user IDs.
   * 
   * @example
   * ["user_d6sbsuumeta4h66ec3il7yxxxx"]
   */
  userIds?: string[];
  static names(): { [key: string]: string } {
    return {
      groupIds: 'GroupIds',
      organizationalUnitIds: 'OrganizationalUnitIds',
      scopeType: 'ScopeType',
      userIds: 'UserIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupIds: { 'type': 'array', 'itemType': 'string' },
      organizationalUnitIds: { 'type': 'array', 'itemType': 'string' },
      scopeType: 'string',
      userIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.groupIds)) {
      $dara.Model.validateArray(this.groupIds);
    }
    if(Array.isArray(this.organizationalUnitIds)) {
      $dara.Model.validateArray(this.organizationalUnitIds);
    }
    if(Array.isArray(this.userIds)) {
      $dara.Model.validateArray(this.userIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateCloudPermissionTemplateRequestCloudAccountResources extends $dara.Model {
  /**
   * @remarks
   * The ID of the cloud account resource.
   * 
   * @example
   * car_01lap4os3aaerckla05vftnsl8edo
   */
  cloudAccountResourceId?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccountResourceId: 'CloudAccountResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccountResourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateCloudPermissionTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether users are allowed to apply for the permission template.
   * 
   * @example
   * true
   */
  allowRequest?: boolean;
  /**
   * @remarks
   * The applicable scope of the permission template, including the scope type and specified users, groups, or organizational units.
   */
  applicableScope?: UpdateCloudPermissionTemplateRequestApplicableScope;
  /**
   * @remarks
   * Specifies whether to exempt the template from approval. Valid values: enabled and disabled. If this parameter is not specified, the original value is retained. Only templates created by administrators can be exempted from approval. Disabling this feature does not restrict the creator type. When you enable or maintain the approval exemption and replace policies, the target policies cannot contain confirmed high-risk policies.
   * 
   * @example
   * disabled
   */
  approvalExemptStatus?: string;
  /**
   * @remarks
   * The client token that is used to ensure idempotence.
   * 
   * @example
   * client-token-example
   */
  clientToken?: string;
  /**
   * @remarks
   * The cloud account ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ac_mkv7rgt4d7i4u7zqtzev2mxxxx
   */
  cloudAccountId?: string;
  /**
   * @remarks
   * The list of cloud account resources.
   */
  cloudAccountResources?: UpdateCloudPermissionTemplateRequestCloudAccountResources[];
  /**
   * @remarks
   * The ID of the permission template.
   * 
   * This parameter is required.
   * 
   * @example
   * cpt_mkv7rgt4d7i4u7zqtzev2mxxxx
   */
  cloudPermissionTemplateId?: string;
  /**
   * @remarks
   * The name of the permission template. The name can be up to 128 characters in length.
   * 
   * @example
   * dev-default
   */
  cloudPermissionTemplateName?: string;
  /**
   * @remarks
   * The description of the permission template. The description can be up to 128 characters in length.
   * 
   * @example
   * instance_for_test
   */
  description?: string;
  /**
   * @remarks
   * The ID of the IDaaS EIAM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum session duration of the role, in seconds. For human users, this is the upper limit for role SSO session duration and cloud role session duration. For machine users, this is the upper limit for Security Token Service (STS) role session duration. Valid values: 3600 to 43200. The value must be a multiple of 60. If this parameter is not specified, the original value is retained.
   * 
   * @example
   * 43200
   */
  roleMaxSessionDurationSeconds?: number;
  /**
   * @remarks
   * The default validity period of STS tokens for machine users, in seconds. This parameter applies only to machine user templates and cannot be greater than the maximum role session duration. Valid values: 3600 to 43200. The value must be a multiple of 60. If this parameter is not specified, the original value is retained.
   * 
   * @example
   * 7200
   */
  stsTokenDefaultDurationSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      allowRequest: 'AllowRequest',
      applicableScope: 'ApplicableScope',
      approvalExemptStatus: 'ApprovalExemptStatus',
      clientToken: 'ClientToken',
      cloudAccountId: 'CloudAccountId',
      cloudAccountResources: 'CloudAccountResources',
      cloudPermissionTemplateId: 'CloudPermissionTemplateId',
      cloudPermissionTemplateName: 'CloudPermissionTemplateName',
      description: 'Description',
      instanceId: 'InstanceId',
      roleMaxSessionDurationSeconds: 'RoleMaxSessionDurationSeconds',
      stsTokenDefaultDurationSeconds: 'StsTokenDefaultDurationSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowRequest: 'boolean',
      applicableScope: UpdateCloudPermissionTemplateRequestApplicableScope,
      approvalExemptStatus: 'string',
      clientToken: 'string',
      cloudAccountId: 'string',
      cloudAccountResources: { 'type': 'array', 'itemType': UpdateCloudPermissionTemplateRequestCloudAccountResources },
      cloudPermissionTemplateId: 'string',
      cloudPermissionTemplateName: 'string',
      description: 'string',
      instanceId: 'string',
      roleMaxSessionDurationSeconds: 'number',
      stsTokenDefaultDurationSeconds: 'number',
    };
  }

  validate() {
    if(this.applicableScope && typeof (this.applicableScope as any).validate === 'function') {
      (this.applicableScope as any).validate();
    }
    if(Array.isArray(this.cloudAccountResources)) {
      $dara.Model.validateArray(this.cloudAccountResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

