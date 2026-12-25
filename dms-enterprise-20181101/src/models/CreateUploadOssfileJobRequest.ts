// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUploadOSSFileJobRequestUploadTarget extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the OSS bucket.
   * 
   * This parameter is required.
   * 
   * @example
   * test_bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The OSS endpoint.
   * 
   * This parameter is required.
   * 
   * @example
   * http://oss-cn-hangzhou.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The name of the OSS object.
   * 
   * This parameter is required.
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

export class CreateUploadOSSFileJobRequest extends $dara.Model {
  /**
   * @remarks
   * The file name.
   * > The file name must end with .txt or .sql, such as test.txt.
   * 
   * This parameter is required.
   * 
   * @example
   * test.sql
   */
  fileName?: string;
  /**
   * @remarks
   * The purpose of uploading the attachment. Valid values:
   * - **datacorrect**: data change ticket
   * - **order_info_attachment**: ticket attachment
   * - **big-file**: batch data import
   * - **sqlreview**: SQL review
   * 
   * This parameter is required.
   * 
   * @example
   * datacorrect
   */
  fileSource?: string;
  /**
   * @remarks
   * The tenant ID.
   * > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * -1
   */
  tid?: number;
  /**
   * @remarks
   * The OSS information.
   * 
   * This parameter is required.
   */
  uploadTarget?: CreateUploadOSSFileJobRequestUploadTarget;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      fileSource: 'FileSource',
      tid: 'Tid',
      uploadTarget: 'UploadTarget',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      fileSource: 'string',
      tid: 'number',
      uploadTarget: CreateUploadOSSFileJobRequestUploadTarget,
    };
  }

  validate() {
    if(this.uploadTarget && typeof (this.uploadTarget as any).validate === 'function') {
      (this.uploadTarget as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

