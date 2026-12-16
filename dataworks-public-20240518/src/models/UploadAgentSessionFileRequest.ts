// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadAgentSessionFileRequestParams extends $dara.Model {
  /**
   * @remarks
   * The MD5 hash of the original bytes, represented as a 32-character lowercase hexadecimal string. This parameter is required for both the prepare and complete stages and must remain consistent.
   * 
   * This parameter is required.
   * 
   * @example
   * b1946ac92492d2347c6235b4d2611184
   */
  contentMd5?: string;
  /**
   * @remarks
   * The original file name. The maximum length is 255 bytes in UTF-8 encoding.
   * 
   * This parameter is required.
   * 
   * @example
   * sample.csv
   */
  name?: string;
  /**
   * @remarks
   * The ID of the target agent session.
   * 
   * This parameter is required.
   * 
   * @example
   * session
   */
  sessionId?: string;
  /**
   * @remarks
   * The number of original bytes. Valid values: 1 to 10485760 (10 MiB). This parameter is required for both the prepare and complete stages and must remain consistent.
   * 
   * This parameter is required.
   * 
   * @example
   * 6
   */
  size?: number;
  /**
   * @remarks
   * The upload ID returned by the prepare stage. This parameter is required when UploadMode is set to complete.
   * 
   * @example
   * bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  uploadId?: string;
  /**
   * @remarks
   * The required upload stage. The prepare stage issues a public OSS PUT URL and does not start a cold session instance. The complete stage resumes the session and allows the runtime to download the file.
   * 
   * This parameter is required.
   * 
   * @example
   * prepare
   */
  uploadMode?: string;
  static names(): { [key: string]: string } {
    return {
      contentMd5: 'ContentMd5',
      name: 'Name',
      sessionId: 'SessionId',
      size: 'Size',
      uploadId: 'UploadId',
      uploadMode: 'UploadMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentMd5: 'string',
      name: 'string',
      sessionId: 'string',
      size: 'number',
      uploadId: 'string',
      uploadMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadAgentSessionFileRequest extends $dara.Model {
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
  params?: UploadAgentSessionFileRequestParams;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      params: UploadAgentSessionFileRequestParams,
    };
  }

  validate() {
    if(this.params && typeof (this.params as any).validate === 'function') {
      (this.params as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

