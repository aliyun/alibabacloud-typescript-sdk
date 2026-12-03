// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CustomRoleDetailDeniedPolicies extends $dara.Model {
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

export class CustomRoleDetailPolicies extends $dara.Model {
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
  /**
   * @remarks
   * The permission source. Valid values:
   * - DIRECT: directly assigned
   * - SUB_POLICY: introduced by recursively expanding sub-policies of directly assigned policies
   * 
   * @example
   * DIRECT
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      policyId: 'policyId',
      policyName: 'policyName',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyId: 'string',
      policyName: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CustomRoleDetail extends $dara.Model {
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1714058507
   */
  createdAt?: number;
  /**
   * @remarks
   * The directly assigned denied permissions, without expanding sub-policies.
   */
  deniedPolicies?: CustomRoleDetailDeniedPolicies[];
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
   * The last modified time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1714058843
   */
  modifiedAt?: number;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The complete set of effective (accepted) permissions, including directly assigned items (source is DIRECT) and items introduced by expanding sub-policies (source is SUB_POLICY).
   */
  policies?: CustomRoleDetailPolicies[];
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
      deniedPolicies: { 'type': 'array', 'itemType': CustomRoleDetailDeniedPolicies },
      description: 'string',
      modifiedAt: 'number',
      namespace: 'string',
      policies: { 'type': 'array', 'itemType': CustomRoleDetailPolicies },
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

