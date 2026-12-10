// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileUploadResponseBodyDataFilesStaging extends $dara.Model {
  /**
   * @remarks
   * The channel identifier used for staging upload.
   * 
   * @example
   * OSS_STAGING
   */
  channel?: string;
  /**
   * @remarks
   * The expiration time of the session or temporary address, in RFC 3339 format.
   * 
   * @example
   * 2026-11-30T02:30:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The request header key-value pairs that must be carried as-is during direct upload.
   * 
   * @example
   * {"Content-Type":"application/octet-stream"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The maximum number of bytes allowed for this staging upload.
   * 
   * @example
   * 256
   */
  maxSize?: number;
  /**
   * @remarks
   * The staging credential for the current upload session. Pass it back as-is when submitting for publication after the file is directly uploaded.
   * 
   * @example
   * ref-u1
   */
  receipt?: string;
  /**
   * @remarks
   * The HTTP method used for direct upload, subject to the return value of this session.
   * 
   * @example
   * PUT
   */
  uploadMethod?: string;
  /**
   * @remarks
   * The short-term upload URL for the current file, which must be used before expiration.
   * 
   * @example
   * https://upload.example.invalid/staging/f1
   */
  uploadUrl?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      expiresAt: 'expiresAt',
      headers: 'headers',
      maxSize: 'maxSize',
      receipt: 'receipt',
      uploadMethod: 'uploadMethod',
      uploadUrl: 'uploadUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      expiresAt: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      maxSize: 'number',
      receipt: 'string',
      uploadMethod: 'string',
      uploadUrl: 'string',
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

export class CreateAgentFileUploadResponseBodyDataFiles extends $dara.Model {
  /**
   * @remarks
   * The unique identifier assigned to the file by the caller in this batch upload, used to match the returned upload session.
   * 
   * @example
   * f1
   */
  clientFileId?: string;
  /**
   * @remarks
   * The expiration time of the session or temporary address, in RFC 3339 format.
   * 
   * @example
   * 2026-11-30T02:30:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The temporary direct upload information for the current file, including the address, request method, request headers, and commit credentials.
   */
  staging?: CreateAgentFileUploadResponseBodyDataFilesStaging;
  /**
   * @remarks
   * The state of the current file upload session.
   * 
   * @example
   * STAGING
   */
  state?: string;
  /**
   * @remarks
   * The asynchronous task ID. Call GetAgentFileTask in the same file space to query the progress and result.
   * 
   * @example
   * tu1
   */
  taskId?: string;
  /**
   * @remarks
   * The upload session ID of a single file, which is used to submit, publish, or stop the upload.
   * 
   * @example
   * u1
   */
  uploadId?: string;
  static names(): { [key: string]: string } {
    return {
      clientFileId: 'clientFileId',
      expiresAt: 'expiresAt',
      staging: 'staging',
      state: 'state',
      taskId: 'taskId',
      uploadId: 'uploadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientFileId: 'string',
      expiresAt: 'string',
      staging: CreateAgentFileUploadResponseBodyDataFilesStaging,
      state: 'string',
      taskId: 'string',
      uploadId: 'string',
    };
  }

  validate() {
    if(this.staging && typeof (this.staging as any).validate === 'function') {
      (this.staging as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The upload sessions returned for each file, corresponding to the clientFileId in the request.
   */
  files?: CreateAgentFileUploadResponseBodyDataFiles[];
  static names(): { [key: string]: string } {
    return {
      files: 'files',
    };
  }

  static types(): { [key: string]: any } {
    return {
      files: { 'type': 'array', 'itemType': CreateAgentFileUploadResponseBodyDataFiles },
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentFileUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business result of the agent file upload request.
   */
  data?: CreateAgentFileUploadResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the call.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to locate the call record.
   * 
   * @example
   * req-example
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateAgentFileUploadResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

