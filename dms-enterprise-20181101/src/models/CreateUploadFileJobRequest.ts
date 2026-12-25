// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUploadFileJobRequest extends $dara.Model {
  /**
   * @remarks
   * The file name.
   * > The file name must end with .txt or .sql, such as test.txt or test.sql.
   * 
   * This parameter is required.
   * 
   * @example
   * test.txt
   */
  fileName?: string;
  /**
   * @remarks
   * The purpose of the uploaded attachment. Valid values:
   * - **datacorrect**: Data change ticket.
   * - **order_info_attachment**: Ticket attachment.
   * - **big-file**: Batch data import.
   * - **sqlreview**: SQL review.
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
   * > You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The URL of the uploaded attachment. Only HTTP and HTTPS URLs are supported.
   * > You can upload an object to a bucket and obtain the shared URL of the object. For more information, see [Share objects](https://help.aliyun.com/document_detail/195674.html).
   * 
   * This parameter is required.
   * 
   * @example
   * https://XXX.oss-cn-hangzhou.aliyuncs.com/test.txt
   */
  uploadURL?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      fileSource: 'FileSource',
      tid: 'Tid',
      uploadURL: 'UploadURL',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      fileSource: 'string',
      tid: 'number',
      uploadURL: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

