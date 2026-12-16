// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetUserCreditLimitRequest extends $dara.Model {
  /**
   * @remarks
   * The individual credit limit. Valid values:
   * - Not specified: No limit is set for the individual.
   * - 0: The account is locked.
   * - Greater than 0: A specific limit that does not exceed the total quota of the organization. Negative values are invalid.
   * 
   * @example
   * 100
   */
  creditLimit?: number;
  /**
   * @remarks
   * The list of target user group IDs, separated by commas. Members of child user groups are recursively included.
   * 
   * @example
   * asdasa
   */
  userGroupIds?: string;
  /**
   * @remarks
   * The list of target user IDs, separated by commas. You must specify at least one of UserIds and UserGroupIds. If both are specified, the union of the two is used.
   * 
   * @example
   * sasdasda
   */
  userIds?: string;
  static names(): { [key: string]: string } {
    return {
      creditLimit: 'CreditLimit',
      userGroupIds: 'UserGroupIds',
      userIds: 'UserIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creditLimit: 'number',
      userGroupIds: 'string',
      userIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

