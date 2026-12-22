// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the basic or composite business condition. You can obtain the ID from the creation result or by calling ListBizCondition.
   * 
   * This parameter is required.
   * 
   * @example
   * 223532
   */
  bizConditionId?: number;
  /**
   * @remarks
   * Optional. The reason for taking the business condition offline or the change description. The value can be up to 128 characters in length. If this parameter is not specified, an empty string is used.
   * 
   * @example
   * c21c3ac0a
   */
  offlineComment?: string;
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
   * Required. The positive integer ID of the target project. In basic mode, this parameter specifies the production environment. In standard mode, this parameter specifies the development environment. You do not need to specify Env.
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
      offlineComment: 'OfflineComment',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
      offlineComment: 'string',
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

