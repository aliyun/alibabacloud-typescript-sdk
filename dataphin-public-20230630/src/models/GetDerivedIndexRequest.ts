// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDerivedIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The environment to query. For a dual-environment project, set this parameter to DEV to query the development environment or PROD to query the production environment. For a basic project, set this parameter only to PROD. Default value: PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * Required. The ID of the derived metric. You can obtain this value from the Data.Data[].Id field returned by ListDerivedIndex.
   * 
   * This parameter is required.
   * 
   * @example
   * 223556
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
   * Required. The ID of the project to which the target object belongs. The project and environment must be the same as those used when the object was retrieved.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Specifies whether to query the draft. Set this parameter to true to query the current working version. Use this value for objects that are created but not submitted. If this parameter is omitted or set to false, the submitted version in the selected environment is queried.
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

