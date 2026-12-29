// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCloudPermissionTemplateRequestApplicableScope extends $dara.Model {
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
   * The list of account IDs.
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

export class CreateCloudPermissionTemplateRequestCloudAccountResources extends $dara.Model {
  /**
   * @remarks
   * The ID of the cloud account resource.
   * 
   * @example
   * car_01l8a1l906kqtkacdfp5dxxxxx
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

export class CreateCloudPermissionTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow users to apply for the permission template. Default value: true.
   * 
   * @example
   * true
   */
  allowRequest?: boolean;
  /**
   * @remarks
   * The applicable scope of the permission template, including the scope type and the specified users, groups, or organizational units.
   */
  applicableScope?: CreateCloudPermissionTemplateRequestApplicableScope;
  /**
   * @remarks
   * The approval exemption configuration for the template. Valid values: enabled and disabled. Default value: disabled. When this parameter is set to enabled, confirmed high-risk policies are rejected.
   * 
   * @example
   * disabled
   */
  approvalExemptStatus?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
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
   * ca_01kmegjc11qa1txxxxx
   */
  cloudAccountId?: string;
  /**
   * @remarks
   * The list of cloud account resource policies.
   */
  cloudAccountResources?: CreateCloudPermissionTemplateRequestCloudAccountResources[];
  /**
   * @remarks
   * The name of the permission template. The name can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * testName
   */
  cloudPermissionTemplateName?: string;
  /**
   * @remarks
   * The usage type of the permission template. Valid values: user (privilege escalation for human users) and application (privilege escalation for M2M applications). Default value: user.
   * 
   * @example
   * user
   */
  cloudPermissionTemplateUsageType?: string;
  /**
   * @remarks
   * The description of the permission template. The description can be up to 128 characters in length.
   * 
   * @example
   * this is a test.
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
   * The permission entity type. A value of cloud_account_role indicates a cloud role, and a value of cloud_account_user_group indicates a RAM user group. Default value: cloud_account_role.
   * 
   * @example
   * cloud_account_user_group
   */
  permissionEntityType?: string;
  /**
   * @remarks
   * This parameter is ignored for user group templates. Unit: seconds. For human roles, this parameter specifies the SSO session duration and the upper limit of the cloud role. For machine roles, this parameter specifies the upper limit of the STS role. Valid values: 3600 to 43200. The value must be a multiple of 60. Default value: 7200 for human roles and 43200 for machine roles.
   * 
   * @example
   * 43200
   */
  roleMaxSessionDurationSeconds?: number;
  /**
   * @remarks
   * This parameter is ignored for user group templates. Unit: seconds. This parameter applies only to machine templates and cannot be greater than the maximum session duration of the role. Valid values: 3600 to 43200. The value must be a multiple of 60. Default value: 7200.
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
      cloudPermissionTemplateName: 'CloudPermissionTemplateName',
      cloudPermissionTemplateUsageType: 'CloudPermissionTemplateUsageType',
      description: 'Description',
      instanceId: 'InstanceId',
      permissionEntityType: 'PermissionEntityType',
      roleMaxSessionDurationSeconds: 'RoleMaxSessionDurationSeconds',
      stsTokenDefaultDurationSeconds: 'StsTokenDefaultDurationSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowRequest: 'boolean',
      applicableScope: CreateCloudPermissionTemplateRequestApplicableScope,
      approvalExemptStatus: 'string',
      clientToken: 'string',
      cloudAccountId: 'string',
      cloudAccountResources: { 'type': 'array', 'itemType': CreateCloudPermissionTemplateRequestCloudAccountResources },
      cloudPermissionTemplateName: 'string',
      cloudPermissionTemplateUsageType: 'string',
      description: 'string',
      instanceId: 'string',
      permissionEntityType: 'string',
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

