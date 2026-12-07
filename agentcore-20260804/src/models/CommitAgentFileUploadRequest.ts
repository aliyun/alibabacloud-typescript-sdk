// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CommitAgentFileUploadRequestBody extends $dara.Model {
  /**
   * @remarks
   * The staging credential of the current upload session. Pass it back as is when submitting the publish request after a direct file upload.
   * 
   * This parameter is required.
   * 
   * @example
   * ref-u1
   */
  receipt?: string;
  static names(): { [key: string]: string } {
    return {
      receipt: 'receipt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      receipt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CommitAgentFileUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for submitting an agent file upload.
   * 
   * This parameter is required.
   */
  body?: CommitAgentFileUploadRequestBody;
  /**
   * @remarks
   * The optional service endpoint ID. If omitted, the workspace of the current agent is selected. If specified, the file space of the endpoint is selected. The space used during submission is the same as the one used when the upload session was created.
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
      body: CommitAgentFileUploadRequestBody,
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

