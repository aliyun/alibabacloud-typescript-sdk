// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileUploadShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for initiating an agent file upload.
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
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
      bodyShrink: 'body',
      serviceEndpointId: 'serviceEndpointId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyShrink: 'string',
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

