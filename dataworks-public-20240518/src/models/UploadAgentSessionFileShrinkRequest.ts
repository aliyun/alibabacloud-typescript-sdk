// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadAgentSessionFileShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC correlation ID for the current request. The Id in the response returns this value exactly as passed to correlate the request and response.
   * 
   * @example
   * attachment-rpc-001
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC protocol version. The example uses 2.0.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * The parameter object for the upload stage. The prepare stage issues an upload URL, and the complete stage confirms that the file is written to the target session instance.
   * 
   * This parameter is required.
   */
  paramsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      paramsShrink: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      paramsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

