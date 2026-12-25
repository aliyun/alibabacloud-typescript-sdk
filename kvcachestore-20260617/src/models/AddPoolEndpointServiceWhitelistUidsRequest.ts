// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddPoolEndpointServiceWhitelistUidsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of user account UIDs to add to the endpoint service whitelist. You can specify up to 19 UIDs, and the total number of UIDs in the whitelist cannot exceed 19 after you deduplicate and merge them. This operation uses append semantics (not overwrite): UIDs that are already in the whitelist are idempotently skipped. For cross-account access, add the UID of the target computing account. After the configuration takes effect, the user account can create an endpoint for this pool. The acceptance is returned via synchronization, and the actual effect converges through asynchronous orchestration.
   * 
   * This parameter is required.
   */
  endpointServiceWhitelistUids?: string[];
  /**
   * @remarks
   * The ID of the pool to which you want to add the whitelist.
   * 
   * This parameter is required.
   * 
   * @example
   * kvcs-pool-xxx
   */
  poolId?: string;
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
      endpointServiceWhitelistUids: 'EndpointServiceWhitelistUids',
      poolId: 'PoolId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointServiceWhitelistUids: { 'type': 'array', 'itemType': 'string' },
      poolId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpointServiceWhitelistUids)) {
      $dara.Model.validateArray(this.endpointServiceWhitelistUids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

