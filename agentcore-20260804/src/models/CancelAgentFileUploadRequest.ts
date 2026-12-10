// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelAgentFileUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The optional service endpoint ID. If omitted, the workspace of the current agent is selected. If provided, the file space of the specified endpoint is selected. When stopping the session, the space used during the creation of the upload session is retained.
   * 
   * @example
   * se-example
   */
  serviceEndpointId?: string;
  static names(): { [key: string]: string } {
    return {
      serviceEndpointId: 'serviceEndpointId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

