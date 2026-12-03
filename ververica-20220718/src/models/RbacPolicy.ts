// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RbacPolicy extends $dara.Model {
  /**
   * @remarks
   * The policy description.
   * 
   * @example
   * Allows viewing the list of custom roles
   */
  description?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 06d81ae2-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  policyId?: string;
  /**
   * @remarks
   * The policy name, which is a globally unique identifier, such as SECURITY__LIST_CUSTOM_ROLES.
   * 
   * This parameter is required.
   * 
   * @example
   * SECURITY__LIST_CUSTOM_ROLES
   */
  policyName?: string;
  /**
   * @remarks
   * The policy status. Valid values: ENABLE: Enabled. DISABLE: Disabled.
   * 
   * @example
   * ENABLE
   */
  state?: string;
  /**
   * @remarks
   * The set of sub-policy names contained in this policy. Having this policy implicitly grants these sub-policies.
   */
  subPolicies?: string[];
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      policyId: 'policyId',
      policyName: 'policyName',
      state: 'state',
      subPolicies: 'subPolicies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      policyId: 'string',
      policyName: 'string',
      state: 'string',
      subPolicies: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.subPolicies)) {
      $dara.Model.validateArray(this.subPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

