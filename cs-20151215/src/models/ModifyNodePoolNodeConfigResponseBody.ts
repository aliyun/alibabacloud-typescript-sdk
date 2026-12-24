// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyNodePoolNodeConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the node pool.
   * 
   * @example
   * np737c3ac1ac684703b9e10673aa2c****
   */
  nodepoolId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7631D83-6E98-1949-B665-766A62****
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * T-5fd211e924e1d00787****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      nodepoolId: 'nodepool_id',
      requestId: 'request_id',
      taskId: 'task_id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodepoolId: 'string',
      requestId: 'string',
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

