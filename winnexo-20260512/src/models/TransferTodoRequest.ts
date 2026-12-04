// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TransferTodoRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is performed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The handover description.
   * 
   * @example
   * Please continue processing
   */
  comment?: string;
  /**
   * @remarks
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The list of target user IDs for the transfer. Valid values: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * ["10086","10087"]
   */
  targetUserIds?: string[];
  /**
   * @remarks
   * The to-do ID.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The list of target user IDs for the transfer. Valid values: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * todo_abc123
   */
  todoId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      comment: 'comment',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      targetUserIds: 'targetUserIds',
      tenantId: 'tenantId',
      todoId: 'todoId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      comment: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      targetUserIds: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
      todoId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targetUserIds)) {
      $dara.Model.validateArray(this.targetUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

