// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEndpointRequest extends $dara.Model {
  /**
   * @remarks
   * The pool ID.
   * 
   * This parameter is required.
   * 
   * @example
   * kvcs-pool-xxx
   */
  poolId?: string;
  /**
   * @remarks
   * The user-side PrivateLink endpoint ID. If this parameter is omitted, the latest record in the pool is located, including deleted records. An idempotent success response is returned for already deleted records. This covers scenarios where creation failed and no ID was generated.
   * 
   * @example
   * ep-xxx
   */
  privatelinkEndpointId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      poolId: 'PoolId',
      privatelinkEndpointId: 'PrivatelinkEndpointId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      poolId: 'string',
      privatelinkEndpointId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

