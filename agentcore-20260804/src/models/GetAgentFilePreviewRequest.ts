// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentFilePreviewRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the entry in the selected file space. A directory path ends with a forward slash (/).
   * 
   * This parameter is required.
   * 
   * @example
   * /data/notes.txt
   */
  path?: string;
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
      path: 'path',
      serviceEndpointId: 'serviceEndpointId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
      serviceEndpointId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

