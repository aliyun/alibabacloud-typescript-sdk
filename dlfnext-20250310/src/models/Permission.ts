// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ColumnMask } from "./ColumnMask";
import { RowFilter } from "./RowFilter";


export class PermissionColumns extends $dara.Model {
  columnNames?: string[];
  excludedColumnNames?: string[];
  static names(): { [key: string]: string } {
    return {
      columnNames: 'columnNames',
      excludedColumnNames: 'excludedColumnNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnNames: { 'type': 'array', 'itemType': 'string' },
      excludedColumnNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.columnNames)) {
      $dara.Model.validateArray(this.columnNames);
    }
    if(Array.isArray(this.excludedColumnNames)) {
      $dara.Model.validateArray(this.excludedColumnNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class Permission extends $dara.Model {
  /**
   * @remarks
   * The access type.
   */
  access?: string;
  columnMasking?: { [key: string]: ColumnMask };
  columns?: PermissionColumns;
  /**
   * @remarks
   * The database name.
   */
  database?: string;
  expireTime?: string;
  function?: string;
  /**
   * @remarks
   * The resource descriptor for the user.
   */
  principal?: string;
  /**
   * @remarks
   * The resource type.
   */
  resourceType?: string;
  rowFilter?: RowFilter;
  /**
   * @remarks
   * The data table name.
   */
  table?: string;
  view?: string;
  static names(): { [key: string]: string } {
    return {
      access: 'access',
      columnMasking: 'columnMasking',
      columns: 'columns',
      database: 'database',
      expireTime: 'expireTime',
      function: 'function',
      principal: 'principal',
      resourceType: 'resourceType',
      rowFilter: 'rowFilter',
      table: 'table',
      view: 'view',
    };
  }

  static types(): { [key: string]: any } {
    return {
      access: 'string',
      columnMasking: { 'type': 'map', 'keyType': 'string', 'valueType': ColumnMask },
      columns: PermissionColumns,
      database: 'string',
      expireTime: 'string',
      function: 'string',
      principal: 'string',
      resourceType: 'string',
      rowFilter: RowFilter,
      table: 'string',
      view: 'string',
    };
  }

  validate() {
    if(this.columnMasking) {
      $dara.Model.validateMap(this.columnMasking);
    }
    if(this.columns && typeof (this.columns as any).validate === 'function') {
      (this.columns as any).validate();
    }
    if(this.rowFilter && typeof (this.rowFilter as any).validate === 'function') {
      (this.rowFilter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

