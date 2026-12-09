// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelCloneNamespaceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 000000
   */
  errCode?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * The request to stop the namespace clone was accepted.
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-4718-9012-1234567890AB
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request to stop the cloning task was successfully submitted.
   */
  result?: boolean;
  static names(): { [key: string]: string } {
    return {
      errCode: 'ErrCode',
      message: 'Message',
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errCode: 'string',
      message: 'string',
      requestId: 'string',
      result: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

