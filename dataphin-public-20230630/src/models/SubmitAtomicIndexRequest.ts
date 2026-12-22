// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the native or derived atomic metric. You can obtain the ID from the ListAtomicIndex operation. You cannot pass the ID of a derived metric.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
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
   * Required. The positive integer ID of the target project. In basic mode, the operation is performed in the production environment. In standard mode, the operation is performed in the development environment. You do not need to pass the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Optional. The reason for submission or change description. The value can be up to 128 characters in length. If this parameter is omitted, an empty string is used.
   * 
   * @example
   * c21c3ac0a
   */
  submitComment?: string;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      submitComment: 'SubmitComment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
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

