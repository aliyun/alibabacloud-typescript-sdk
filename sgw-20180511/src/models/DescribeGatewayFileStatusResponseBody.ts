// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayFileStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 1EDBC004-6B1C-4511-ACF5-0B4875BA****
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the file in the file share of the file gateway. The following values are returned:
   * 
   * - Not found: The file path does not exist.
   * - Clean: The file is synchronized.
   * - Waiting to upload: The file is waiting to be uploaded.
   * - Uploading: The file is being uploaded.
   * - Waiting to download: The file is waiting to be downloaded.
   * - Downloading: The file is being downloaded.
   * - Unknown status: The file status is unknown. We recommend that you retry the request.
   * 
   * @example
   * Clean
   */
  status?: string;
  /**
   * @remarks
   * The result of the request. The following values are returned:
   * 
   * - true: The request was successful.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      status: 'string',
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

