// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentFilesRequestBodyItems extends $dara.Model {
  /**
   * @remarks
   * The type of the item. Valid values: FILE: indicates a file. DIRECTORY: indicates a directory.
   * 
   * This parameter is required.
   * 
   * @example
   * FILE
   */
  kind?: string;
  /**
   * @remarks
   * The path of the item in the selected file space. A directory path must end with a forward slash (/).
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

export class DeleteAgentFilesRequestBody extends $dara.Model {
  /**
   * @remarks
   * The selected items for this operation. At least one item is required. If a directory is selected, all its descendants are included.
   * 
   * This parameter is required.
   */
  items?: DeleteAgentFilesRequestBodyItems[];
  static names(): { [key: string]: string } {
    return {
      items: 'items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': DeleteAgentFilesRequestBodyItems },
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

export class DeleteAgentFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for deleting an agent file or directory.
   * 
   * This parameter is required.
   */
  body?: DeleteAgentFilesRequestBody;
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
      body: DeleteAgentFilesRequestBody,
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

