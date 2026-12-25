// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskFlowNameAndDescRequest extends $dara.Model {
  /**
   * @remarks
   * The task flow ID, which is the unique identifier of the task flow. You can call the [ListTaskFlow](https://help.aliyun.com/document_detail/424565.html) or [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 15***
   */
  dagId?: number;
  /**
   * @remarks
   * The new name of the task flow.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  dagName?: string;
  /**
   * @remarks
   * The new description of the task flow.
   * 
   * @example
   * test
   */
  description?: string;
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
      dagName: 'DagName',
      description: 'Description',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dagId: 'number',
      dagName: 'string',
      description: 'string',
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

