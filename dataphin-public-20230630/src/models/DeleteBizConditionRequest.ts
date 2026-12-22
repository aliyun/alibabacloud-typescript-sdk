// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the basic or composite business filter. You can obtain the ID from the creation result or ListBizCondition.
   * 
   * This parameter is required.
   * 
   * @example
   * 223532
   */
  bizConditionId?: number;
  /**
   * @remarks
   * Optional. The reason for deletion or change description. The maximum length is 128 characters. An empty string is used if omitted.
   * 
   * @example
   * c21c3ac0a
   */
  deleteComment?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operating user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, this operates on the production environment. In standard mode, this operates on the development environment. You do not need to specify Env.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      bizConditionId: 'BizConditionId',
      deleteComment: 'DeleteComment',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
      deleteComment: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

