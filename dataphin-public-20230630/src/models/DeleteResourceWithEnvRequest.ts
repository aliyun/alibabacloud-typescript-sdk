// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteResourceWithEnvRequest extends $dara.Model {
  /**
   * @remarks
   * The comment.
   * 
   * This parameter is required.
   * 
   * @example
   * Test
   */
  comment?: string;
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
   * The resource file ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 10300010201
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
   * The operator ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1030111021
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      env: 'Env',
      id: 'Id',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      env: 'string',
      id: 'number',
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

