// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineFactTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ModelId of the fact table. You can obtain it from the FACT row returned by CreateFactTable or ListLogicalTables.
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * Optional. The reason for taking the table offline or the change description. The maximum length is 128 characters. If omitted, an empty string is used.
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
   * The ID of the operation user.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, operations are performed in the production environment. In standard mode, operations are performed in the development environment. You do not need to specify Env.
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

