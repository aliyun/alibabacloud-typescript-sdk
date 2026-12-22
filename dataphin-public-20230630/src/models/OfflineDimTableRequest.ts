// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineDimTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ModelId of the dimension table. You can obtain this value from the DIM row in the response of the CreateDimTable or ListLogicalTables operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * Optional. The reason for taking the dimension table offline or the change description. The value can be up to 128 characters in length. If this parameter is not specified, an empty string is used.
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
   * Required. The positive integer ID of the target project. In Basic mode, the operation applies to the production environment. In Standard mode, the operation applies to the development environment. You do not need to specify the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      modelId: 'ModelId',
      offlineComment: 'OfflineComment',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelId: 'number',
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

