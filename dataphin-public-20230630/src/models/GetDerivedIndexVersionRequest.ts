// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDerivedIndexVersionRequest extends $dara.Model {
  /**
   * @remarks
   * For dual-environment projects, set this parameter to DEV to query the development environment or PROD to query the production environment. For basic projects, set this parameter only to PROD. Default value: PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * Required. The value can be obtained from the Data.Data[].Id field returned by ListDerivedIndex. Alternatively, you can use the Data[].ModelId field returned by GetObjectVersions. Do not pass the Id of the version record.
   * 
   * This parameter is required.
   * 
   * @example
   * 223556
   */
  id?: number;
  /**
   * @remarks
   * Required. First, call GetObjectVersions and select the Data[].Version field for the same object and environment. Pass the value exactly as a string. Do not pass the Id of the version record.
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
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The ID of the project to which the target object belongs. This must be consistent with the project and environment used when retrieving the object.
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

