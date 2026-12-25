// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUserCloudAccessResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business return code. `200` is returned if the deletion is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The operation result message. `success` is returned if the deletion is successful, and an error message is returned if the deletion fails.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 2f97b083-1a64-4ecf-9be7-4d26780563ac
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the deletion is successful. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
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

