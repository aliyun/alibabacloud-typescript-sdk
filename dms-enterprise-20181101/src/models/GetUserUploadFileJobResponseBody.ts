// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserUploadFileJobResponseBodyUploadFileJobDetailUploadOSSParam extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the OSS bucket.
   * 
   * @example
   * test_bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The endpoint of OSS.
   * 
   * @example
   * http://oss-cn-hangzhou.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The name of the OSS object.
   * 
   * @example
   * test.sql
   */
  objectName?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      endpoint: 'Endpoint',
      objectName: 'ObjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      endpoint: 'string',
      objectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserUploadFileJobResponseBodyUploadFileJobDetail extends $dara.Model {
  /**
   * @remarks
   * The attachment key returned after the attachment is successfully uploaded. You can use this key when creating a ticket.
   * 
   * @example
   * upload_3c7edea3-e4c3-4403-857d-737043036f69_test.sql
   */
  attachmentKey?: string;
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * test.sql
   */
  fileName?: string;
  /**
   * @remarks
   * The file size. Unit: bytes.
   * 
   * @example
   * 2968269
   */
  fileSize?: number;
  /**
   * @remarks
   * The purpose of the file upload. Valid values:
   * - **datacorrect**: Data change ticket.
   * - **order_info_attachment**: Ticket attachment.
   * - **big-file**: Batch data import.
   * - **sqlreview**: SQL review.
   * 
   * @example
   * datacorrect
   */
  fileSource?: string;
  /**
   * @remarks
   * The JobKey of the attachment upload task.
   * 
   * @example
   * 65254a4c1614235217749100e
   */
  jobKey?: string;
  /**
   * @remarks
   * The status of the attachment upload task. Valid values:
   * - **INIT**: Initialized.
   * - **PENDING**: Waiting for task fetching.
   * - **BE_SCHEDULED**: Waiting to be scheduled.
   * - **FAIL**: Execution failed.
   * - **SUCCESS**: Execution succeeded.
   * - **RUNNING**: Running.
   * 
   * @example
   * SUCCESS
   */
  jobStatus?: string;
  /**
   * @remarks
   * The description of the task status.
   * 
   * @example
   * success
   */
  jobStatusDesc?: string;
  /**
   * @remarks
   * The OSS information of the uploaded attachment.
   * > This parameter is displayed when the **UploadType** parameter is set to **OSS**.
   */
  uploadOSSParam?: GetUserUploadFileJobResponseBodyUploadFileJobDetailUploadOSSParam;
  /**
   * @remarks
   * The type of the attachment upload task. Valid values:
   * - **URL**
   * - **OSS**
   * 
   * @example
   * URL
   */
  uploadType?: string;
  /**
   * @remarks
   * The URL of the uploaded attachment.
   * > This parameter is displayed when the **UploadType** parameter is set to **URL**.
   * 
   * @example
   * http://xxxx/test.sql
   */
  uploadURL?: string;
  /**
   * @remarks
   * The uploaded size. Unit: bytes.
   * 
   * @example
   * 2968269
   */
  uploadedSize?: number;
  static names(): { [key: string]: string } {
    return {
      attachmentKey: 'AttachmentKey',
      fileName: 'FileName',
      fileSize: 'FileSize',
      fileSource: 'FileSource',
      jobKey: 'JobKey',
      jobStatus: 'JobStatus',
      jobStatusDesc: 'JobStatusDesc',
      uploadOSSParam: 'UploadOSSParam',
      uploadType: 'UploadType',
      uploadURL: 'UploadURL',
      uploadedSize: 'UploadedSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachmentKey: 'string',
      fileName: 'string',
      fileSize: 'number',
      fileSource: 'string',
      jobKey: 'string',
      jobStatus: 'string',
      jobStatusDesc: 'string',
      uploadOSSParam: GetUserUploadFileJobResponseBodyUploadFileJobDetailUploadOSSParam,
      uploadType: 'string',
      uploadURL: 'string',
      uploadedSize: 'number',
    };
  }

  validate() {
    if(this.uploadOSSParam && typeof (this.uploadOSSParam as any).validate === 'function') {
      (this.uploadOSSParam as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetUserUploadFileJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * BDEFE9F2-B3B4-42D0-83AE-ECF9FC067DCD
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The details of the attachment upload task.
   */
  uploadFileJobDetail?: GetUserUploadFileJobResponseBodyUploadFileJobDetail;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
      uploadFileJobDetail: 'UploadFileJobDetail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
      uploadFileJobDetail: GetUserUploadFileJobResponseBodyUploadFileJobDetail,
    };
  }

  validate() {
    if(this.uploadFileJobDetail && typeof (this.uploadFileJobDetail as any).validate === 'function') {
      (this.uploadFileJobDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

