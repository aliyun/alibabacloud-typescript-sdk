// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RebuildDBInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The queue number for the rebuild task. When the number is 0, the rebuild and migration process starts.
   * 
   * @example
   * 3298015
   */
  migrationId?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 355DA57C-8CC4-40AB-B3F8-B684BA32EB9E
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * 208676661
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      migrationId: 'MigrationId',
      requestId: 'RequestId',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      migrationId: 'number',
      requestId: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

