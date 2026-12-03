// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetProgressResponseBodyDataObjectList extends $dara.Model {
  /**
   * @remarks
   * The number of migrated partitions.
   * 
   * @example
   * 80
   */
  partitionDone?: number;
  /**
   * @remarks
   * The number of partitions pending migration.
   * 
   * @example
   * 20
   */
  partitionTodo?: number;
  /**
   * @remarks
   * The amount of migrated data, in bytes.
   * 
   * @example
   * 1073741824
   */
  sizeDone?: number;
  /**
   * @remarks
   * The amount of data pending migration, in bytes.
   * 
   * @example
   * 536870912
   */
  sizeTodo?: number;
  /**
   * @remarks
   * The ID of the data source.
   * 
   * @example
   * 123
   */
  sourceId?: number;
  /**
   * @remarks
   * The name of the data source.
   * 
   * @example
   * source_demo
   */
  sourceName?: string;
  /**
   * @remarks
   * The number of running migration tasks.
   * 
   * @example
   * 1
   */
  taskDoing?: number;
  /**
   * @remarks
   * The number of completed migration tasks.
   * 
   * @example
   * 20
   */
  taskDone?: number;
  /**
   * @remarks
   * The number of pending or failed migration tasks.
   * 
   * @example
   * 4
   */
  taskTodo?: number;
  static names(): { [key: string]: string } {
    return {
      partitionDone: 'partitionDone',
      partitionTodo: 'partitionTodo',
      sizeDone: 'sizeDone',
      sizeTodo: 'sizeTodo',
      sourceId: 'sourceId',
      sourceName: 'sourceName',
      taskDoing: 'taskDoing',
      taskDone: 'taskDone',
      taskTodo: 'taskTodo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      partitionDone: 'number',
      partitionTodo: 'number',
      sizeDone: 'number',
      sizeTodo: 'number',
      sourceId: 'number',
      sourceName: 'string',
      taskDoing: 'number',
      taskDone: 'number',
      taskTodo: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetProgressResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of migration progress for each data source.
   */
  objectList?: GetProgressResponseBodyDataObjectList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of data sources returned on the current page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of data sources that meet the query conditions.
   * 
   * @example
   * 2
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      objectList: 'objectList',
      pageNum: 'pageNum',
      pageSize: 'pageSize',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectList: { 'type': 'array', 'itemType': GetProgressResponseBodyDataObjectList },
      pageNum: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.objectList)) {
      $dara.Model.validateArray(this.objectList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetProgressResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paging query results.
   */
  data?: GetProgressResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetProgressResponseBodyData,
      requestId: 'string',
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

