// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAtomicIndexVersionRequest extends $dara.Model {
  /**
   * @remarks
   * For dual-environment projects, set this parameter to DEV to query the development environment or PROD to query the production environment. For basic projects, only PROD is supported. If this parameter is omitted, the default value is PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * Required. The value can be obtained from Data.Data[].Id returned by ListAtomicIndex, or from Data[].ModelId returned by GetObjectVersions. Do not pass the Id of the version record.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  id?: number;
  /**
   * @remarks
   * Required. Call GetObjectVersions first, select Data[].Version for the same object and environment, and pass the value as a string exactly as returned. Do not pass the Id of the version record.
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
   * The ID of the operator user.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. Specify the ID of the project to which the target object belongs. The project and environment must be consistent with those used when the object was obtained.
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

