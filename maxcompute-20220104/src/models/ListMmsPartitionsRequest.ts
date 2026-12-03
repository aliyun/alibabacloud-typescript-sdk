// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMmsPartitionsRequestSorter extends $dara.Model {
  /**
   * @remarks
   * Sorts by lastDdlTime.
   * 
   * @example
   * desc
   */
  lastDdlTime?: string;
  /**
   * @remarks
   * Sorts by the number of rows.
   * 
   * @example
   * desc
   */
  numRows?: string;
  /**
   * @remarks
   * Sorts by data size.
   * 
   * @example
   * asc
   */
  size?: string;
  static names(): { [key: string]: string } {
    return {
      lastDdlTime: 'lastDdlTime',
      numRows: 'numRows',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lastDdlTime: 'string',
      numRows: 'string',
      size: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMmsPartitionsRequest extends $dara.Model {
  sorter?: ListMmsPartitionsRequestSorter;
  /**
   * @remarks
   * The database ID.
   * 
   * @example
   * 2
   */
  dbId?: number;
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * d1
   */
  dbName?: string;
  /**
   * @remarks
   * The maximum value of lastDdlTime.
   * 
   * @example
   * 2024-12-17 19:44:42
   */
  lastDdlTimeEnd?: string;
  /**
   * @remarks
   * The minimum value of lastDdlTime.
   * 
   * @example
   * 2024-12-17 15:44:42
   */
  lastDdlTimeStart?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The migration status.
   */
  status?: string[];
  /**
   * @remarks
   * The ID of the table to which the partition belongs.
   * 
   * @example
   * 20323
   */
  tableId?: number;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * t1
   */
  tableName?: string;
  /**
   * @remarks
   * Filters partitions with updated metadata.
   * 
   * @example
   * false
   */
  updated?: boolean;
  /**
   * @remarks
   * The partition value.
   * 
   * @example
   * p1=1/p2=abc
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      sorter: 'sorter',
      dbId: 'dbId',
      dbName: 'dbName',
      lastDdlTimeEnd: 'lastDdlTimeEnd',
      lastDdlTimeStart: 'lastDdlTimeStart',
      pageNum: 'pageNum',
      pageSize: 'pageSize',
      status: 'status',
      tableId: 'tableId',
      tableName: 'tableName',
      updated: 'updated',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sorter: ListMmsPartitionsRequestSorter,
      dbId: 'number',
      dbName: 'string',
      lastDdlTimeEnd: 'string',
      lastDdlTimeStart: 'string',
      pageNum: 'number',
      pageSize: 'number',
      status: { 'type': 'array', 'itemType': 'string' },
      tableId: 'number',
      tableName: 'string',
      updated: 'boolean',
      value: 'string',
    };
  }

  validate() {
    if(this.sorter && typeof (this.sorter as any).validate === 'function') {
      (this.sorter as any).validate();
    }
    if(Array.isArray(this.status)) {
      $dara.Model.validateArray(this.status);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

