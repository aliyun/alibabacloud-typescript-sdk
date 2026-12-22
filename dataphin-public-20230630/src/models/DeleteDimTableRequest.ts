// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDimTableRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. The reason for deletion or change description. Maximum 128 characters. An empty string is used if omitted.
   * 
   * @example
   * c21c3ac0a
   */
  deleteComment?: string;
  /**
   * @remarks
   * Required. The ModelId of the dimension table. You can obtain this value from the DIM row in the response of CreateDimTable or ListLogicalTables.
   * 
   * This parameter is required.
   * 
   * @example
   * 223396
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
   * The operating user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, the operation applies to the production environment. In standard mode, the operation applies to the development environment. The Env parameter is not required.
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

