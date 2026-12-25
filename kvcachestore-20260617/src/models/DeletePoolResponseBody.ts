// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeletePoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * Deleted Pool ID
   * 
   * @example
   * kvcs-pool-xxx
   */
  poolId?: string;
  /**
   * @remarks
   * Request ID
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

