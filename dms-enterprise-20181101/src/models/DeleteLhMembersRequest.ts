// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteLhMembersRequest extends $dara.Model {
  /**
   * @remarks
   * The list of target user information.
   * 
   * This parameter is required.
   */
  memberIds?: number[];
  /**
   * @remarks
   * The object ID:
   * 
   * - The project workspace ID (Id). You can call the [GetLhSpaceByName](https://help.aliyun.com/document_detail/424379.html) operation to obtain this value.
   * - The task flow ID (Id). You can call the [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 9***
   */
  objectId?: number;
  /**
   * @remarks
   * The object type. Valid values:
   * - **0**: project workspace
   * - **1**: task flow
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  objectType?: number;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain this value.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      memberIds: 'MemberIds',
      objectId: 'ObjectId',
      objectType: 'ObjectType',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memberIds: { 'type': 'array', 'itemType': 'number' },
      objectId: 'number',
      objectType: 'number',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.memberIds)) {
      $dara.Model.validateArray(this.memberIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

