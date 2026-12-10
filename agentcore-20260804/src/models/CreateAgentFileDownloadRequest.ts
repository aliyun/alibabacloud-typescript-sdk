// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileDownloadRequestBodyItems extends $dara.Model {
  /**
   * @remarks
   * The type of the item. FILE indicates a file, and DIRECTORY indicates a directory.
   * 
   * This parameter is required.
   * 
   * @example
   * FILE
   */
  kind?: string;
  /**
   * @remarks
   * The path of the item in the selected file space. Directory paths must end with a forward slash (/).
   * 
   * This parameter is required.
   * 
   * @example
   * /data/notes.txt
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      kind: 'kind',
      path: 'path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kind: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileDownloadRequestBody extends $dara.Model {
  /**
   * @remarks
   * The items selected for this operation. At least one item is required. If a directory is selected, all its descendants are included.
   * 
   * This parameter is required.
   */
  items?: CreateAgentFileDownloadRequestBodyItems[];
  static names(): { [key: string]: string } {
    return {
      items: 'items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': CreateAgentFileDownloadRequestBodyItems },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileDownloadRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for requesting the download of agent files.
   * 
   * This parameter is required.
   */
  body?: CreateAgentFileDownloadRequestBody;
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
      body: CreateAgentFileDownloadRequestBody,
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

