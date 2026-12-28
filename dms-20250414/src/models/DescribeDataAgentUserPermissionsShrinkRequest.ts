// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDataAgentUserPermissionsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The query scope specified by database and table pairs. If not specified, the entire workspace is queried. You can specify up to 1,000 database and table pairs, and the total number of table names across all pairs cannot exceed 1,000.
   */
  databaseScopesShrink?: string;
  /**
   * @remarks
   * The UID of the account to query or the principal identifier of the role, up to 128 characters in length. Example account identifier: `209074723538726xxx`. Example role identifier: `209074723538726xxx:rolexxx`. Full name rules override role wildcard rules.
   * 
   * @example
   * 209074723538726xxx:rolexxx
   */
  userKey?: string;
  /**
   * @remarks
   * The public workspace ID. The maximum length is 64 characters.
   * 
   * @example
   * b5pvepooxfvcowb9gnpwfxxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      databaseScopesShrink: 'DatabaseScopes',
      userKey: 'UserKey',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseScopesShrink: 'string',
      userKey: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

