// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOperatorTaskRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * am-bp19aaaaaa****
   */
  DBClusterId?: string;
  /**
   * @example
   * true
   */
  includeData?: boolean;
  /**
   * @example
   * ["item_0","item_b"]
   */
  itemIds?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      includeData: 'IncludeData',
      itemIds: 'ItemIds',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      includeData: 'boolean',
      itemIds: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

