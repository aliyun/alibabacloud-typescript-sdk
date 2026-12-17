// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The destination bucket for the current upload.
   * 
   * @example
   * creative-assets-7c82a9
   */
  bucket?: string;
  /**
   * @remarks
   * The destination OSS endpoint for the current upload.
   * 
   * @example
   * https://oss-cn-shanghai.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The file size, in bytes.
   * 
   * @example
   * 245760
   */
  fileSize?: number;
  /**
   * @remarks
   * The media asset business ID.
   * 
   * @example
   * d493ec9b612371f1b3e6bb9d5492a201
   */
  mediaId?: string;
  /**
   * @remarks
   * The destination object key for the current upload.
   * 
   * @example
   * assets/2030/01/07/08/image/d493ec9b612371f1b3e6bb9d5492a201.png
   */
  objectKey?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 1F48455F-482B-5E6A-94DD-C633F3BB6629
   */
  requestId?: string;
  /**
   * @remarks
   * The current status.
   * 
   * @example
   * REGISTERED
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of `true` indicates that the request is successful.
   * 
   * This parameter is required.
   */
  success?: boolean;
  /**
   * @remarks
   * The upload record ID, which can be used to confirm the upload or reference the file.
   * 
   * @example
   * upl_5811457b1f3949239c7183159b67a2ec
   */
  uploadRecordId?: string;
  static names(): { [key: string]: string } {
    return {
      bucket: 'Bucket',
      endpoint: 'Endpoint',
      fileSize: 'FileSize',
      mediaId: 'MediaId',
      objectKey: 'ObjectKey',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
      uploadRecordId: 'UploadRecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      endpoint: 'string',
      fileSize: 'number',
      mediaId: 'string',
      objectKey: 'string',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
      uploadRecordId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

