// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the basic or composite business filter. You can obtain the ID from the creation result or by calling the ListBizCondition operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 223532
   */
  bizConditionId?: number;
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
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the destination project. In basic mode, the operation is performed in the production environment. In standard mode, the operation is performed in the development environment. You do not need to specify the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Optional. The reason for submission or description of changes. The value can be up to 128 characters in length. If this parameter is not specified, an empty string is used.
   * 
   * @example
   * c21c3ac0a
   */
  submitComment?: string;
  static names(): { [key: string]: string } {
    return {
      bizConditionId: 'BizConditionId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      submitComment: 'SubmitComment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      submitComment: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

