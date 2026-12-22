// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the native or derived atomic metric. You can obtain the ID from ListAtomicIndex. Do not pass a derived metric ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * Optional. The reason for taking the metric offline or the change description. Maximum 128 characters. If omitted, an empty string is used.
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
   * Required. The positive integer ID of the target project. In basic mode, the operation is performed in the production environment. In standard mode, the operation is performed in the development environment. You do not need to specify Env.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      offlineComment: 'OfflineComment',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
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

