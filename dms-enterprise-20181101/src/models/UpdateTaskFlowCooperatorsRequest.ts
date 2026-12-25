// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskFlowCooperatorsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of user IDs of the collaborators to update.
   */
  cooperatorIds?: string[];
  /**
   * @remarks
   * The task flow ID. You can obtain this parameter by calling the [ListTaskFlow](https://help.aliyun.com/document_detail/424565.html) or [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 11****
   */
  dagId?: number;
  /**
   * @remarks
   * The tenant ID.
   * > You can view the tenant ID by hovering over the profile icon in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      cooperatorIds: 'CooperatorIds',
      dagId: 'DagId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cooperatorIds: { 'type': 'array', 'itemType': 'string' },
      dagId: 'number',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.cooperatorIds)) {
      $dara.Model.validateArray(this.cooperatorIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

