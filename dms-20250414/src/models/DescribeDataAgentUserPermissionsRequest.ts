// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDataAgentUserPermissionsRequestDatabaseScopes extends $dara.Model {
  /**
   * @remarks
   * The database identifier for this query scope. Wildcard `*` is supported.
   * 
   * @example
   * test
   */
  databaseKey?: string;
  /**
   * @remarks
   * The list of table names to query permissions for in this database. Wildcard `*` is supported. If this parameter is empty, tables are not filtered by name.
   */
  tableNames?: string[];
  static names(): { [key: string]: string } {
    return {
      databaseKey: 'DatabaseKey',
      tableNames: 'TableNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseKey: 'string',
      tableNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tableNames)) {
      $dara.Model.validateArray(this.tableNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDataAgentUserPermissionsRequest extends $dara.Model {
  /**
   * @remarks
   * The query scopes specified by database and table pairs. If this parameter is not specified, the entire workspace is queried. You can specify up to 1,000 database and table scopes, and the total number of table names across all scopes cannot exceed 1,000.
   */
  databaseScopes?: DescribeDataAgentUserPermissionsRequestDatabaseScopes[];
  /**
   * @remarks
   * The UID of the account to be queried or the principal identifier of the role. The maximum length is 128 characters. Account identifier example: `209074723538726xxx`. Role identifier example: `209074723538726xxx:rolexxx`. Full name rules override role wildcard rules.
   * 
   * @example
   * 209074723538726xxx:rolexxx
   */
  userKey?: string;
  /**
   * @remarks
   * The ID of the public workspace. The maximum length is 64 characters.
   * 
   * @example
   * b5pvepooxfvcowb9gnpwfxxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      databaseScopes: 'DatabaseScopes',
      userKey: 'UserKey',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseScopes: { 'type': 'array', 'itemType': DescribeDataAgentUserPermissionsRequestDatabaseScopes },
      userKey: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.databaseScopes)) {
      $dara.Model.validateArray(this.databaseScopes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

