// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentDirectoryRequestBody extends $dara.Model {
  /**
   * @remarks
   * The path of the parent directory in the selected file space. The root directory is /, and subdirectories end with /.
   * 
   * This parameter is required.
   * 
   * @example
   * /data/
   */
  directory?: string;
  /**
   * @remarks
   * The name of the new subdirectory, excluding the parent directory path.
   * 
   * This parameter is required.
   * 
   * @example
   * archive
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      directory: 'directory',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directory: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentDirectoryRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for creating an agent file directory.
   * 
   * This parameter is required.
   */
  body?: CreateAgentDirectoryRequestBody;
  /**
   * @remarks
   * The optional service endpoint ID. If omitted, the workspace of the current agent is selected. If specified, the file space of the endpoint is selected.
   * 
   * @example
   * se-example
   */
  serviceEndpointId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      serviceEndpointId: 'serviceEndpointId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateAgentDirectoryRequestBody,
      serviceEndpointId: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

