// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHomoAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The query environment.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The ID of the atomic metric.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  id?: number;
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
   * The ID of the project to query.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Specifies whether to start from a draft.
   * 
   * @example
   * true
   */
  queryDraft?: boolean;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      id: 'Id',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      queryDraft: 'QueryDraft',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      id: 'number',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      queryDraft: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

