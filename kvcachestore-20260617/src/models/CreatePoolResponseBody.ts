// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * The order ID in the Lingxiao sales domain. Production and deployment progress is subject to asynchronous processes. You can call GetPool to query the pool status.
   * 
   * @example
   * 2026110400012345678
   */
  orderId?: string;
  /**
   * @remarks
   * The ID of the created pool, in the g3p-xxxxxx format.
   * 
   * @example
   * kvcs-pool-xxx
   */
  poolId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * request-id-xxx
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      orderId: 'OrderId',
      poolId: 'PoolId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderId: 'string',
      poolId: 'string',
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

