// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetBizConditionVersionRequest extends $dara.Model {
  /**
   * @remarks
   * For dual-environment projects, pass DEV to query the development environment and PROD to query the production environment. For basic projects, only use PROD. If omitted, the default value is PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * Required. You can obtain this value from the Data.Data[].Id parameter returned by ListBizCondition. You can also use the Data[].ModelId parameter returned by GetObjectVersions. Do not pass the Id of the version record.
   * 
   * This parameter is required.
   * 
   * @example
   * 223535
   */
  id?: number;
  /**
   * @remarks
   * Required. First, call GetObjectVersions, select Data[].Version for the same object and environment, and pass it as a string exactly as returned. Do not pass the Id of the version record.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  modelVersion?: string;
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
   * Required. Specify the ID of the project to which the target object belongs. Keep the project and environment consistent with those used when obtaining the object.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      id: 'Id',
      modelVersion: 'ModelVersion',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      id: 'number',
      modelVersion: 'string',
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

