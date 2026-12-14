// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAttachmentsUploadTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the credential or download URL, in ISO 8601 format (UTC).
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-01-01T00:15:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The ID of the attachment file, returned by the upload task creation API.
   * 
   * This parameter is required.
   * 
   * @example
   * att_12345678
   */
  fileId?: string;
  /**
   * @remarks
   * The set of signature fields required for direct form-based upload. When uploading the file, you must submit all key-value pairs as form fields exactly as they are.
   * 
   * This parameter is required.
   * 
   * @example
   * {"key":"source/att_12345678.md","policy":"eyJleHBpcmF0aW9uIjoiMjAyNi0wMS0wMVQwMDoxNTowMFoifQ==","x-oss-signature-version":"OSS4-HMAC-SHA256"}
   */
  formFields?: { [key: string]: string };
  /**
   * @remarks
   * The destination HTTPS URL for direct form-based upload of the file (HTTP POST multipart/form-data).
   * 
   * This parameter is required.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com
   */
  uploadUrl?: string;
  /**
   * @remarks
   * The relative path of the file in the session workspace. This path is consistent with the workspacePath returned when the upload task is created.
   * 
   * This parameter is required.
   * 
   * @example
   * source/att_12345678.md
   */
  workspacePath?: string;
  static names(): { [key: string]: string } {
    return {
      expiresAt: 'expiresAt',
      fileId: 'fileId',
      formFields: 'formFields',
      uploadUrl: 'uploadUrl',
      workspacePath: 'workspacePath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAt: 'string',
      fileId: 'string',
      formFields: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      uploadUrl: 'string',
      workspacePath: 'string',
    };
  }

  validate() {
    if(this.formFields) {
      $dara.Model.validateMap(this.formFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAttachmentsUploadTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The session attachment upload task and direct upload credential information.
   * 
   * This parameter is required.
   */
  data?: CreateAttachmentsUploadTaskResponseBodyData;
  /**
   * @remarks
   * The request ID, which is used to locate and troubleshoot issues.
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success.
   * 
   * This parameter is required.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: CreateAttachmentsUploadTaskResponseBodyData,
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

