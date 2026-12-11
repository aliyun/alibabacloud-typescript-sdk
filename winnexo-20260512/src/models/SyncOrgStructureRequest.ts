// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SyncOrgStructureRequestDepartments extends $dara.Model {
  /**
   * @remarks
   * The department ID. This is an external identifier, and the client must ensure its uniqueness.
   * 
   * @example
   * exampleDeptId
   */
  deptId?: string;
  /**
   * @remarks
   * The department name.
   * 
   * @example
   * string_value
   */
  deptName?: string;
  /**
   * @remarks
   * The sort order. A smaller value indicates a higher priority.
   * 
   * @example
   * 1
   */
  order?: number;
  /**
   * @remarks
   * The parent department ID. A value of null indicates a level-1 or root department.
   * 
   * @example
   * exampleParentDeptId
   */
  parentDeptId?: string;
  static names(): { [key: string]: string } {
    return {
      deptId: 'deptId',
      deptName: 'deptName',
      order: 'order',
      parentDeptId: 'parentDeptId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deptId: 'string',
      deptName: 'string',
      order: 'number',
      parentDeptId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SyncOrgStructureRequestMembers extends $dara.Model {
  /**
   * @remarks
   * The user identifier. In SAML scenarios, this is the email address or UPN, and it must match rbj_user_account.account_id.
   * 
   * @example
   * exampleAccountId
   */
  accountId?: string;
  /**
   * @remarks
   * The ID of the department to which the member belongs. The value must correspond to a deptId in departments.
   * 
   * @example
   * exampleDeptId
   */
  deptId?: string;
  /**
   * @remarks
   * The user name. This parameter is optional and used for display purposes.
   * 
   * @example
   * SampleName.pdf
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      deptId: 'deptId',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      deptId: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SyncOrgStructureRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is performed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The enterprise identifier. The value must be the same as the corpId returned by listAvailableConfigs.
   * 
   * This parameter is required.
   * 
   * @example
   * exampleCorpId
   */
  corpId?: string;
  /**
   * @remarks
   * The list of departments. The list must contain at least one root department.
   * 
   * This parameter is required.
   */
  departments?: SyncOrgStructureRequestDepartments[];
  /**
   * @remarks
   * The list of members. This parameter is required when syncMembers is set to true.
   */
  members?: SyncOrgStructureRequestMembers[];
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). You must specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). You must specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The platform type. Valid values: saml, oauth2, and custom.
   * 
   * This parameter is required.
   * 
   * @example
   * saml
   */
  platformType?: string;
  /**
   * @remarks
   * The SSO configuration ID. This parameter is optional for SAML and OAuth2. If not specified, it is automatically derived based on corpId. If multiple IdPs use the same corpId, you must explicitly specify this parameter. Otherwise, an AMBIGUOUS error is returned. This parameter is not required for custom.
   * 
   * @example
   * exampleSsoSettingsId
   */
  ssoSettingsId?: string;
  /**
   * @remarks
   * Specifies whether to synchronize member relationships. This parameter is forcibly set to false in custom mode.
   * 
   * @example
   * false
   */
  syncMembers?: boolean;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      corpId: 'corpId',
      departments: 'departments',
      members: 'members',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      platformType: 'platformType',
      ssoSettingsId: 'ssoSettingsId',
      syncMembers: 'syncMembers',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      corpId: 'string',
      departments: { 'type': 'array', 'itemType': SyncOrgStructureRequestDepartments },
      members: { 'type': 'array', 'itemType': SyncOrgStructureRequestMembers },
      opsUserCode: 'string',
      opsUserId: 'string',
      platformType: 'string',
      ssoSettingsId: 'string',
      syncMembers: 'boolean',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.departments)) {
      $dara.Model.validateArray(this.departments);
    }
    if(Array.isArray(this.members)) {
      $dara.Model.validateArray(this.members);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

