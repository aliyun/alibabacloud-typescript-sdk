// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelOperatorTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the database cluster, which is the AnalyticDB for MySQL Data Lakehouse Edition instance to which the online operator service belongs. It must be the same as the one used when the task was submitted.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp19aaaaaa****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The JSON string of the array of item IDs to cancel. A maximum of 50 items are supported, and each ID must match the regular expression ^[a-zA-Z0-9_-]{1,64}$. If this parameter is omitted, all items of the task are canceled. If the array contains unknown IDs that do not belong to the task, the business error INVALID_ARGUMENT is returned and no cancellation is performed. Duplicate IDs are automatically deduplicated.
   * 
   * @example
   * ["item_0","item_b"]
   */
  itemIds?: string;
  /**
   * @remarks
   * The ID of the task. It must be 1 to 64 characters in length and is obtained from the Data.TaskId returned by InvokeOperator, in the format of op_ followed by a 32-character hexadecimal string. If the task does not exist, an HTTP 200 business error TASK_NOT_FOUND is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * op_9f1c2b3a4d5e6f708192a3b4c5d6e7f8
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      itemIds: 'ItemIds',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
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

