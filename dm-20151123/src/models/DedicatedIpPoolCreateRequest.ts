// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpPoolCreateRequest extends $dara.Model {
  /**
   * @remarks
   * Instance IDs of the purchased IP instances. Separate multiple IDs with commas (,). You can obtain instance IDs from the response of the DedicatedIpNonePoolList operation.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx86271,dmipsg15cdc5517xxxxxx696b25f47xxx86272
   */
  buyResourceIds?: string;
  /**
   * @remarks
   * The name of the IP address pool. The name must be 1 to 50 characters in length and can contain letters, digits, underscores (_), and hyphens (-). The name cannot be modified after the IP address pool is created.
   * 
   * @example
   * demo-ip-pool
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      buyResourceIds: 'BuyResourceIds',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyResourceIds: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

