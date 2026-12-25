// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SuspendTaskFlowInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The task flow ID. You can obtain this parameter by calling the [ListTaskFlow](https://help.aliyun.com/document_detail/424565.html) or [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 7***
   */
  dagId?: number;
  /**
   * @remarks
   * The ID of the task flow execution record. You can obtain this parameter by calling the [ListTaskFlowInstance](https://help.aliyun.com/document_detail/424689.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 47****
   */
  dagInstanceId?: number;
  /**
   * @remarks
   * The tenant ID.
   * > You can move the pointer over the profile picture in the upper-right corner and view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      dagId: 'DagId',
      dagInstanceId: 'DagInstanceId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dagId: 'number',
      dagInstanceId: 'number',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

