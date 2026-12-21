// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOssObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The exact number of files in the directory when LimitExceeded is false. Returns 0 for an empty directory. When LimitExceeded is true, returns the limit plus 1, indicating that there are at least this many files.
   * 
   * @example
   * 12
   */
  fileCount?: number;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * Indicates whether the file count exceeds the limit for C2PA batch signing tasks. The value is false when the count exactly reaches the limit. The service immediately returns true after finding the first file that exceeds the limit.
   * 
   * @example
   * false
   */
  limitExceeded?: boolean;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A03DCE-4091-1A91-9810-692C3D783877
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
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      fileCount: 'FileCount',
      httpStatusCode: 'HttpStatusCode',
      limitExceeded: 'LimitExceeded',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      fileCount: 'number',
      httpStatusCode: 'number',
      limitExceeded: 'boolean',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

