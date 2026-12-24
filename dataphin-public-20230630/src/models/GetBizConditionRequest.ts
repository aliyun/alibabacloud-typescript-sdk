// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * The query environment. For a dual-environment project, set this parameter to DEV to query the development environment or PROD to query the production environment. For a basic project, only PROD is supported. If this parameter is omitted, the default value is PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * Required. The ID of the business filter. You can set this parameter to the value of Data.Data[].Id returned by ListBizCondition.
   * 
   * This parameter is required.
   * 
   * @example
   * 223535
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
   * Required. The ID of the project to which the target object belongs. Make sure that the project and environment are the same as those used when you obtained the object.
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

