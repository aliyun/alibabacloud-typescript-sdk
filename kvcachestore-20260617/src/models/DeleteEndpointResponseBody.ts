// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEndpointResponseBody extends $dara.Model {
  /**
   * @remarks
   * Pool ID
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
  /**
   * @remarks
   * The endpoint status after the request is accepted. The value is Deleting. For idempotent requests on deleted records, Deleted is returned.
   * 
   * @example
   * Deleting
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      poolId: 'PoolId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      poolId: 'string',
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

