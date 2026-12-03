// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMmsJobsRequestSorter extends $dara.Model {
  /**
   * @remarks
   * Specifies the sort order by status.
   * 
   * @example
   * desc
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMmsJobsRequest extends $dara.Model {
  sorter?: ListMmsJobsRequestSorter;
  /**
   * @remarks
   * The destination MaxCompute project.
   * 
   * @example
   * mms_test
   */
  dstDbName?: string;
  /**
   * @remarks
   * The destination MaxCompute table.
   * 
   * @example
   * test_table_1
   */
  dstTableName?: string;
  /**
   * @remarks
   * The data source name.
   * 
   * @example
   * demo
   */
  name?: string;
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
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The source database name.
   * 
   * @example
   * test_db_1
   */
  srcDbName?: string;
  /**
   * @remarks
   * The source table name.
   * 
   * @example
   * test_table_1
   */
  srcTableName?: string;
  /**
   * @remarks
   * The migration plan status.
   * 
   * @example
   * DOING
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether the job is stopped.
   * 
   * @example
   * 1
   */
  stopped?: number;
  /**
   * @remarks
   * timer id
   * 
   * @example
   * 1
   */
  timerId?: number;
  static names(): { [key: string]: string } {
    return {
      sorter: 'sorter',
      dstDbName: 'dstDbName',
      dstTableName: 'dstTableName',
      name: 'name',
      pageNum: 'pageNum',
      pageSize: 'pageSize',
      srcDbName: 'srcDbName',
      srcTableName: 'srcTableName',
      status: 'status',
      stopped: 'stopped',
      timerId: 'timerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sorter: ListMmsJobsRequestSorter,
      dstDbName: 'string',
      dstTableName: 'string',
      name: 'string',
      pageNum: 'number',
      pageSize: 'number',
      srcDbName: 'string',
      srcTableName: 'string',
      status: 'string',
      stopped: 'number',
      timerId: 'number',
    };
  }

  validate() {
    if(this.sorter && typeof (this.sorter as any).validate === 'function') {
      (this.sorter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

