// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDataAgentUserPermissionsResponseBodyDataRowColumnPermissions extends $dara.Model {
  /**
   * @remarks
   * The list of column names that are allowed to be accessed in this row and column permission record. Wildcard `*` is supported. An empty value indicates that this list is not configured.
   */
  allowedColumns?: string[];
  /**
   * @remarks
   * The database identifier for this row and column permission. Wildcard `*` is supported.
   * 
   * @example
   * test
   */
  databaseKey?: string;
  /**
   * @remarks
   * The list of column names that are denied access in this row and column permission record. Wildcard `*` is supported. An empty value indicates that this list is not configured.
   */
  deniedColumns?: string[];
  /**
   * @remarks
   * The row filter condition for this row and column permission. For example, `month=\"b\"` indicates filtering by the month field. An empty value indicates that no row filtering is performed.
   * 
   * @example
   * month=\"b\"
   */
  rowFilter?: string;
  /**
   * @remarks
   * The table name for this row and column permission. Wildcard `*` is supported.
   * 
   * @example
   * sales
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      allowedColumns: 'AllowedColumns',
      databaseKey: 'DatabaseKey',
      deniedColumns: 'DeniedColumns',
      rowFilter: 'RowFilter',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedColumns: { 'type': 'array', 'itemType': 'string' },
      databaseKey: 'string',
      deniedColumns: { 'type': 'array', 'itemType': 'string' },
      rowFilter: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.allowedColumns)) {
      $dara.Model.validateArray(this.allowedColumns);
    }
    if(Array.isArray(this.deniedColumns)) {
      $dara.Model.validateArray(this.deniedColumns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDataAgentUserPermissionsResponseBodyDataTablePermissions extends $dara.Model {
  /**
   * @remarks
   * The list of table names that are allowed to be accessed in this database permission record. Wildcard `*` is supported. An empty value indicates that this list is not configured.
   */
  allowedTables?: string[];
  /**
   * @remarks
   * The database identifier for this table permission. Wildcard `*` is supported.
   * 
   * @example
   * test
   */
  databaseKey?: string;
  /**
   * @remarks
   * The list of table names that are denied access in this database permission record. Wildcard `*` is supported. An empty value indicates that this list is not configured.
   */
  deniedTables?: string[];
  static names(): { [key: string]: string } {
    return {
      allowedTables: 'AllowedTables',
      databaseKey: 'DatabaseKey',
      deniedTables: 'DeniedTables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedTables: { 'type': 'array', 'itemType': 'string' },
      databaseKey: 'string',
      deniedTables: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.allowedTables)) {
      $dara.Model.validateArray(this.allowedTables);
    }
    if(Array.isArray(this.deniedTables)) {
      $dara.Model.validateArray(this.deniedTables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDataAgentUserPermissionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The default data access policy. Valid values: DENY and ALLOW. This policy is used only when the database has no explicit table permission records.
   * 
   * @example
   * DENY
   */
  dataPermissionDefaultPolicy?: string;
  /**
   * @remarks
   * The list of row and column permissions organized by database and table. If a column matches both allow and deny rules, the deny rule takes precedence.
   */
  rowColumnPermissions?: DescribeDataAgentUserPermissionsResponseBodyDataRowColumnPermissions[];
  /**
   * @remarks
   * The list of table permissions organized by database. If a table matches both allow and deny rules, the deny rule takes precedence.
   */
  tablePermissions?: DescribeDataAgentUserPermissionsResponseBodyDataTablePermissions[];
  static names(): { [key: string]: string } {
    return {
      dataPermissionDefaultPolicy: 'DataPermissionDefaultPolicy',
      rowColumnPermissions: 'RowColumnPermissions',
      tablePermissions: 'TablePermissions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataPermissionDefaultPolicy: 'string',
      rowColumnPermissions: { 'type': 'array', 'itemType': DescribeDataAgentUserPermissionsResponseBodyDataRowColumnPermissions },
      tablePermissions: { 'type': 'array', 'itemType': DescribeDataAgentUserPermissionsResponseBodyDataTablePermissions },
    };
  }

  validate() {
    if(Array.isArray(this.rowColumnPermissions)) {
      $dara.Model.validateArray(this.rowColumnPermissions);
    }
    if(Array.isArray(this.tablePermissions)) {
      $dara.Model.validateArray(this.tablePermissions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDataAgentUserPermissionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The computed data permissions of the user, including the default data access policy, table permissions, and row and column permissions.
   */
  data?: DescribeDataAgentUserPermissionsResponseBodyData;
  /**
   * @remarks
   * The returned status code. A value of Success indicates success, and other values indicate errors.
   * 
   * @example
   * Success
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Specified parameter is not valid.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * E0D2-*****-A63B6
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values: true and false.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeDataAgentUserPermissionsResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

