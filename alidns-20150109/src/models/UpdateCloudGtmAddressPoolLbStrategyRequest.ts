// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCloudGtmAddressPoolLbStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The language in which the response is returned. Valid values:
   * 
   * - zh-CN: Chinese.
   * 
   * - en-US: English. This is the default value.
   * 
   * @example
   * en-US
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The load balancing policy for addresses in the address pool. Valid values:
   * 
   * - round_robin: Round-robin. Returns all addresses for DNS resolution requests from any source and rotates the order of all addresses each time.
   * 
   * - sequence: Sequential. Returns the address with the smaller sequence number for DNS resolution requests from any source. The sequence number indicates the priority of the address. A smaller sequence number indicates a higher priority. If the address with the smaller sequence number is unavailable, the address with the next smaller sequence number is returned.
   * 
   * - weight: Weighted. Allows you to set different weights for each address to return addresses based on the weight ratio for DNS resolution queries.
   * 
   * - source_nearest: Nearest access. Uses the intelligent DNS resolution feature. Global Traffic Manager (GTM) returns different addresses based on the source of the DNS resolution request to achieve nearest access for users.
   * 
   * @example
   * sequence
   */
  addressLbStrategy?: string;
  /**
   * @remarks
   * The ID of the address pool.
   * 
   * @example
   * pool-89528023225442****
   */
  addressPoolId?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. The client generates the token and must ensure that it is unique across different requests. The token can be up to 64 ASCII characters in length.
   * 
   * @example
   * 1ae05db4-10e7-11ef-b126-00163e24****
   */
  clientToken?: string;
  /**
   * @remarks
   * The service mode for recovering preceding resources when the load balancing policy for addresses is set to sequence. Valid values:
   * 
   * - preemptive: Preemptive mode. When a preceding resource recovers, the address with the smaller sequence number is preferentially used.
   * 
   * - non_preemptive: Non-preemptive mode. When a preceding resource recovers, the current address is still used.
   * 
   * @example
   * preemptive
   */
  sequenceLbStrategyMode?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      addressLbStrategy: 'AddressLbStrategy',
      addressPoolId: 'AddressPoolId',
      clientToken: 'ClientToken',
      sequenceLbStrategyMode: 'SequenceLbStrategyMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      addressLbStrategy: 'string',
      addressPoolId: 'string',
      clientToken: 'string',
      sequenceLbStrategyMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

