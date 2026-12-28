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
   * The list of table names to query permissions for in this database. Wildcard `*` is supported. If empty, no filtering by table name is applied.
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
   * The query scope specified by database and table pairs. If not specified, the entire workspace is queried. You can specify up to 1,000 database and table pairs, and the total number of table names across all pairs cannot exceed 1,000.
   */
  databaseScopes?: DescribeDataAgentUserPermissionsRequestDatabaseScopes[];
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

