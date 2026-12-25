// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the modified pool.
   * 
   * @example
   * kvcs-pool-xxx
   */
  poolId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id-xxx
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      poolId: 'PoolId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

