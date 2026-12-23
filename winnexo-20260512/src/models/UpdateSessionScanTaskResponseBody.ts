// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSessionScanTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code, such as ERR.* or InvalidParameter.*, indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The ID of the task definition, which is returned by the create or list task operation. The value is a positive integer in text format.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The error description. This parameter is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The current version of the task. When updating, pass the version number returned by the most recent query.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      definitionId: 'definitionId',
      message: 'message',
      requestId: 'requestId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      definitionId: 'string',
      message: 'string',
      requestId: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

