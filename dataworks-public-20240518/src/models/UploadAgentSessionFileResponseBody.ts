// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadAgentSessionFileResponseBodyJsonRpcResponseError extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC error code.
   * 
   * @example
   * 400
   */
  code?: number;
  /**
   * @remarks
   * The optional additional error information. The content depends on the error type.
   * 
   * @example
   * {}
   */
  data?: any;
  /**
   * @remarks
   * The business error code.
   * 
   * @example
   * SESSION_ATTACHMENT_OBJECT_MISMATCH
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * SESSION_ATTACHMENT_OBJECT_MISMATCH
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      errorCode: 'ErrorCode',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: 'any',
      errorCode: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadAgentSessionFileResponseBodyJsonRpcResponseResultSignature extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the current upload signature, represented as an ISO 8601 UTC string. The trailing Z indicates UTC, and fractional seconds may be included. The signature is valid for 5 minutes. Signature expiration does not indicate that the staged object is deleted.
   * 
   * @example
   * 2026-11-12T09:46:33.477365753Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * All signed request headers that must be included in the PUT request. The names and values must be used exactly as returned. This includes Content-Type, Content-MD5, Content-Length, x-oss-object-acl, and x-oss-forbid-overwrite.
   * 
   * @example
   * {"Content-Type":"application/octet-stream","Content-MD5":"sZRqySSS0jR8YjW00mERhA==","Content-Length":"6","x-oss-object-acl":"private","x-oss-forbid-overwrite":"true"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The complete signed HTTPS PUT URL returned by the prepare stage. It must be used exactly as returned for the upload. The example displayed for this field does not contain a valid signature. For actual requests, use the value returned in the current call.
   * 
   * @example
   * https://attachments.example.test/signed
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      expiresAt: 'ExpiresAt',
      headers: 'Headers',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAt: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      url: 'string',
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadAgentSessionFileResponseBodyJsonRpcResponseResult extends $dara.Model {
  /**
   * @remarks
   * The ID of the attachment.
   * 
   * @example
   * bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  id?: string;
  /**
   * @remarks
   * The original file name.
   * 
   * @example
   * sample.csv
   */
  name?: string;
  /**
   * @remarks
   * The relative path in the working directory of the session.
   * 
   * @example
   * upload/session_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.csv
   */
  relativePath?: string;
  /**
   * @remarks
   * The time-limited Object Storage Service (OSS) signature returned by the prepare stage.
   */
  signature?: UploadAgentSessionFileResponseBodyJsonRpcResponseResultSignature;
  /**
   * @remarks
   * The number of bytes of the file saved in the instance.
   * 
   * @example
   * 6
   */
  size?: number;
  /**
   * @remarks
   * The staged upload ID issued by the prepare stage.
   * 
   * @example
   * bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  uploadId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
      relativePath: 'RelativePath',
      signature: 'Signature',
      size: 'Size',
      uploadId: 'UploadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
      relativePath: 'string',
      signature: UploadAgentSessionFileResponseBodyJsonRpcResponseResultSignature,
      size: 'number',
      uploadId: 'string',
    };
  }

  validate() {
    if(this.signature && typeof (this.signature as any).validate === 'function') {
      (this.signature as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadAgentSessionFileResponseBodyJsonRpcResponse extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC fault message. This field is not returned upon success.
   */
  error?: UploadAgentSessionFileResponseBodyJsonRpcResponseError;
  /**
   * @remarks
   * The JSON-RPC correlation ID for the current request. It is passed by the caller and returned exactly as passed.
   * 
   * @example
   * attachment-rpc-001
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC protocol version.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * Issues a staged upload URL or returns the attachment information after the file is written to the instance.
   */
  result?: UploadAgentSessionFileResponseBodyJsonRpcResponseResult;
  /**
   * @remarks
   * The response time, represented as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1789549200000
   */
  timestamp?: number;
  static names(): { [key: string]: string } {
    return {
      error: 'Error',
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      result: 'Result',
      timestamp: 'Timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      error: UploadAgentSessionFileResponseBodyJsonRpcResponseError,
      id: 'string',
      jsonrpc: 'string',
      result: UploadAgentSessionFileResponseBodyJsonRpcResponseResult,
      timestamp: 'number',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadAgentSessionFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC response. Returns Result upon success and Error upon a protocol error.
   */
  jsonRpcResponse?: UploadAgentSessionFileResponseBodyJsonRpcResponse;
  /**
   * @remarks
   * The server correlation ID for the current request. You can provide this value for troubleshooting.
   * 
   * @example
   * 01A0B6E0-E005-1465-B5DE-5CD17677426F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      jsonRpcResponse: 'JsonRpcResponse',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jsonRpcResponse: UploadAgentSessionFileResponseBodyJsonRpcResponse,
      requestId: 'string',
    };
  }

  validate() {
    if(this.jsonRpcResponse && typeof (this.jsonRpcResponse as any).validate === 'function') {
      (this.jsonRpcResponse as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

