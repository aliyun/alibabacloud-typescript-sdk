// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTenantUserRolesRequest extends $dara.Model {
  /**
   * @remarks
   * The user account ID in the MaxCompute tenant.
   * 
   * @example
   * 100931896542****
   */
  accountId?: string;
  /**
   * @remarks
   * The list of tenant role names to be granted to the user.
   */
  grant?: string[];
  /**
   * @remarks
   * The list of tenant role names to be revoked from the user.
   */
  revoke?: string[];
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      grant: 'grant',
      revoke: 'revoke',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      grant: { 'type': 'array', 'itemType': 'string' },
      revoke: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.grant)) {
      $dara.Model.validateArray(this.grant);
    }
    if(Array.isArray(this.revoke)) {
      $dara.Model.validateArray(this.revoke);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

