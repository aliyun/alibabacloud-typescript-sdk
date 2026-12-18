// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDiskPoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the disk pool.
   * 
   * @example
   * dp-xdsssafsda
   */
  diskPoolId?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 50155660025****
   */
  orderId?: number;
  /**
   * @remarks
   * The request ID. This ID is returned regardless of whether the API call is successful.
   * 
   * @example
   * 17EE62D8-064E-5404-8B0D-72122478****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      diskPoolId: 'DiskPoolId',
      orderId: 'OrderId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskPoolId: 'string',
      orderId: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

