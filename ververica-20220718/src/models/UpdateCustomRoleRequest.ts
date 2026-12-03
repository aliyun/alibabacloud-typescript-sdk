// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCustomRoleRequest extends $dara.Model {
  /**
   * @remarks
   * The list of policy IDs denied to the role.
   * 
   * @example
   * []
   */
  deniedPolicyIds?: string[];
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
   * The list of policy IDs granted to the role.
   * 
   * @example
   * ["06d81ae2-xxxx-xxxx-xxxx-xxxxxxxxxxxx"]
   */
  policyIds?: string[];
  static names(): { [key: string]: string } {
    return {
      deniedPolicyIds: 'deniedPolicyIds',
      description: 'description',
      policyIds: 'policyIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deniedPolicyIds: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      policyIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.deniedPolicyIds)) {
      $dara.Model.validateArray(this.deniedPolicyIds);
    }
    if(Array.isArray(this.policyIds)) {
      $dara.Model.validateArray(this.policyIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

