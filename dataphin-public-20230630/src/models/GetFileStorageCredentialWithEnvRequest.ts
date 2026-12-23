// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFileStorageCredentialWithEnvRequest extends $dara.Model {
  /**
   * @remarks
   * The environment identifier. Valid values: DEV and PROD. If this parameter is not specified, the default environment logic of the project is used.
   * 
   * @example
   * DEV
   */
  env?: string;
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
   * The project ID. This parameter is required when the temporary authorization is used to create a resource file.
   * 
   * @example
   * 1030131021
   */
  projectId?: number;
  /**
   * @remarks
   * The purpose of the authorization. Valid values: RESOURCE (used to create a resource file), COMPUTE_SOURCE_SETTING (used to store compute source configurations), and NONE (no specific purpose). Default value: NONE.
   * 
   * @example
   * RESOURCE
   */
  purpose?: string;
  /**
   * @remarks
   * Specifies whether to use the internal endpoint. Default value: false.
   */
  useVpcEndpoint?: boolean;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      purpose: 'Purpose',
      useVpcEndpoint: 'UseVpcEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      purpose: 'string',
      useVpcEndpoint: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

