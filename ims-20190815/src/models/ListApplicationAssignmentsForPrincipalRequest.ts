// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListApplicationAssignmentsForPrincipalRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of results per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to retrieve the next page of results. This parameter is not required for the first call.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The principal name of the RAM user or the name of the RAM role.
   * 
   * - User principal name: The format is `<username>@<account-id>.onaliyun.com`. You can obtain it by calling the GetUser or ListUsers API operation.
   * - Role name: You can obtain it by calling the RAM ListRoles API operation.
   * 
   * This parameter is required. If you do not specify this parameter, the call fails and the error code `MissingPrincipalName` (400) is returned.
   * 
   * @example
   * user@example.onaliyun.com
   */
  principalName?: string;
  /**
   * @remarks
   * The type of the target principal for the application assignment.
   * 
   * - user: The principal type is RAM user. In this case, PrincipalName must be a user principal name.
   * - role: The principal type is RAM role. In this case, PrincipalName must be a role name.
   * 
   * @example
   * user
   */
  principalType?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      principalName: 'PrincipalName',
      principalType: 'PrincipalType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      principalName: 'string',
      principalType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

