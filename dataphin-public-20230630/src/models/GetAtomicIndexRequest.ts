// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The environment to query. Default value: PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The ID of the atomic metric to query. You can obtain this ID from the response of ListAtomicIndex.
   * 
   * This parameter is required.
   * 
   * @example
   * 12356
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
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The ID of the project to which the atomic metric to be queried belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * 7128268454335680
   */
  projectId?: number;
  /**
   * @remarks
   * Specifies whether to query drafts. Set this parameter to true when querying a newly created and unsubmitted metric. If this parameter is omitted, the submitted content in the current environment is queried.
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

