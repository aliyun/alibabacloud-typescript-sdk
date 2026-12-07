// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AttachUserLoginPolicyUserGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the logon policy to which you want to associate the user groups.
   * 
   * @example
   * up-89unlabdl****
   */
  policyId?: string;
  /**
   * @remarks
   * The list of user group IDs to associate.
   */
  userGroupIds?: string[];
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      policyId: 'PolicyId',
      userGroupIds: 'UserGroupIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      policyId: 'string',
      userGroupIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.userGroupIds)) {
      $dara.Model.validateArray(this.userGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

