// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CustomRoleDeniedPolicies extends $dara.Model {
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 06d81ae2-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  policyId?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * SECURITY__LIST_CUSTOM_ROLES
   */
  policyName?: string;
  static names(): { [key: string]: string } {
    return {
      policyId: 'policyId',
      policyName: 'policyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyId: 'string',
      policyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CustomRolePolicies extends $dara.Model {
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 06d81ae2-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  policyId?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * SECURITY__LIST_CUSTOM_ROLES
   */
  policyName?: string;
  static names(): { [key: string]: string } {
    return {
      policyId: 'policyId',
      policyName: 'policyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyId: 'string',
      policyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CustomRole extends $dara.Model {
  /**
   * @remarks
   * The creation time, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1714058507
   */
  createdAt?: number;
  /**
   * @remarks
   * The directly assigned denied permissions, excluding expanded sub-policies.
   */
  deniedPolicies?: CustomRoleDeniedPolicies[];
  /**
   * @remarks
   * The role description.
   * 
   * @example
   * Custom development role
   */
  description?: string;
  /**
   * @remarks
   * The last modified time, represented as a UNIX timestamp in seconds.
   * 
   * @example
   * 1714058843
   */
  modifiedAt?: number;
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The directly assigned accepted permissions, excluding expanded sub-policies.
   */
  policies?: CustomRolePolicies[];
  /**
   * @remarks
   * Specifies whether the role is predefined.
   */
  preDefined?: boolean;
  /**
   * @remarks
   * The role ID.
   * 
   * @example
   * 5f2d9a8c-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  roleId?: string;
  /**
   * @remarks
   * The role name.
   * 
   * This parameter is required.
   * 
   * @example
   * developer-role
   */
  roleName?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * a14bd5d90a****
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      deniedPolicies: 'deniedPolicies',
      description: 'description',
      modifiedAt: 'modifiedAt',
      namespace: 'namespace',
      policies: 'policies',
      preDefined: 'preDefined',
      roleId: 'roleId',
      roleName: 'roleName',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      deniedPolicies: { 'type': 'array', 'itemType': CustomRoleDeniedPolicies },
      description: 'string',
      modifiedAt: 'number',
      namespace: 'string',
      policies: { 'type': 'array', 'itemType': CustomRolePolicies },
      preDefined: 'boolean',
      roleId: 'string',
      roleName: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deniedPolicies)) {
      $dara.Model.validateArray(this.deniedPolicies);
    }
    if(Array.isArray(this.policies)) {
      $dara.Model.validateArray(this.policies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

