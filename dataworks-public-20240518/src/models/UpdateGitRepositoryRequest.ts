// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGitRepositoryRequest extends $dara.Model {
  /**
   * @remarks
   * The connection configuration in JSON format, including the SSH private key.
   * 
   * @example
   * {}
   */
  connectionProperties?: string;
  /**
   * @remarks
   * The authentication mode. Only SshKeyMode is supported.
   * 
   * @example
   * SshKeyMode
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The resource identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  id?: string;
  /**
   * @remarks
   * The workspace identifier used for execution context and permission verification.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      id: 'Id',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionProperties: 'string',
      connectionPropertiesMode: 'string',
      id: 'string',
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

