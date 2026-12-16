// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGitRepositoryRequest extends $dara.Model {
  /**
   * @remarks
   * The connection configuration in JSON format, which includes the SSH private key.
   * 
   * This parameter is required.
   * 
   * @example
   * {}
   */
  connectionProperties?: string;
  /**
   * @remarks
   * The authentication mode. Only SshKeyMode is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * SshKeyMode
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionProperties: 'string',
      connectionPropertiesMode: 'string',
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

