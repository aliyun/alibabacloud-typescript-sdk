// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateStorageBundleResponseBody extends $dara.Model {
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
   * The request ID.
   * 
   * @example
   * 2AD80BDC-E05C-4A77-BBAD-5EDAEDE6D333
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the gateway cluster.
   * 
   * @example
   * sb-000ibk4xrlr03qrjr***
   */
  storageBundleId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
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
      storageBundleId: 'StorageBundleId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      storageBundleId: 'string',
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

