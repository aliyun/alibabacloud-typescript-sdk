// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileUploadRequestBodyFiles extends $dara.Model {
  /**
   * @remarks
   * The unique identifier assigned to the file by the caller in this upload batch. This ID is used to match the returned upload session.
   * 
   * This parameter is required.
   * 
   * @example
   * f1
   */
  clientFileId?: string;
  /**
   * @remarks
   * The name of the file to upload.
   * 
   * This parameter is required.
   * 
   * @example
   * notes.txt
   */
  name?: string;
  /**
   * @remarks
   * The size of the file in bytes. A single file can be 0 to 5,000,000,000 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * 256
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      clientFileId: 'clientFileId',
      name: 'name',
      sizeBytes: 'sizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientFileId: 'string',
      name: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileUploadRequestBody extends $dara.Model {
  /**
   * @remarks
   * The path of the parent directory in the selected file space. The root directory is /, and subdirectories must end with /.
   * 
   * This parameter is required.
   * 
   * @example
   * /data/
   */
  directory?: string;
  /**
   * @remarks
   * The list of files to upload. Specify one item for a single file or multiple items for batch upload.
   * 
   * This parameter is required.
   */
  files?: CreateAgentFileUploadRequestBodyFiles[];
  static names(): { [key: string]: string } {
    return {
      directory: 'directory',
      files: 'files',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directory: 'string',
      files: { 'type': 'array', 'itemType': CreateAgentFileUploadRequestBodyFiles },
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for initiating an agent file upload.
   * 
   * This parameter is required.
   */
  body?: CreateAgentFileUploadRequestBody;
  /**
   * @remarks
   * The optional service endpoint ID. If omitted, the workspace of the current agent is selected. If provided, the file space of the specified endpoint is selected.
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
      body: CreateAgentFileUploadRequestBody,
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

