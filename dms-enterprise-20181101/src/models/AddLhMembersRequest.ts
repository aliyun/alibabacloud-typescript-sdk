// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddLhMembersRequestMembers extends $dara.Model {
  /**
   * @remarks
   * The list of permission roles.
   * 
   * This parameter is required.
   */
  roles?: string[];
  /**
   * @remarks
   * The user ID of the user to be added. You can call the [ListUsers](https://help.aliyun.com/document_detail/141938.html) or [GetUser](https://help.aliyun.com/document_detail/147098.html) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 15****
   */
  userId?: number;
  static names(): { [key: string]: string } {
    return {
      roles: 'Roles',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roles: { 'type': 'array', 'itemType': 'string' },
      userId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.roles)) {
      $dara.Model.validateArray(this.roles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddLhMembersRequest extends $dara.Model {
  /**
   * @remarks
   * The list of target user information.
   * 
   * This parameter is required.
   */
  members?: AddLhMembersRequestMembers[];
  /**
   * @remarks
   * The object ID:
   * 
   * - Project workspace ID (Id). You can call the [GetLhSpaceByName](https://help.aliyun.com/document_detail/424379.html) operation to obtain this value.
   * - Task flow ID (Id). You can call the [ListLhTaskFlowAndScenario](https://help.aliyun.com/document_detail/426672.html) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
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
   * 0
   */
  objectType?: number;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain this value.
   * 
   * @example
   * 3000
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      members: 'Members',
      objectId: 'ObjectId',
      objectType: 'ObjectType',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      members: { 'type': 'array', 'itemType': AddLhMembersRequestMembers },
      objectId: 'number',
      objectType: 'number',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.members)) {
      $dara.Model.validateArray(this.members);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

