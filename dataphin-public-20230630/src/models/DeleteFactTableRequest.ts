// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteFactTableRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. The reason for deletion or change description. The value can be up to 128 characters in length. If this parameter is omitted, an empty string is used.
   * 
   * @example
   * c21c3ac0a
   */
  deleteComment?: string;
  /**
   * @remarks
   * Required. The ModelId of the fact table. You can obtain this value from the FACT row in the response of CreateFactTable or ListLogicalTables.
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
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
   * The ID of the operating user.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, the operation is performed on the production environment. In standard mode, the operation is performed on the development environment. You do not need to specify the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      deleteComment: 'DeleteComment',
      modelId: 'ModelId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleteComment: 'string',
      modelId: 'number',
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

