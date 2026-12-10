// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileDownloadShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for requesting the download of agent files.
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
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

