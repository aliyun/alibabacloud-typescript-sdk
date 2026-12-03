// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpPoolUpdateRequest extends $dara.Model {
  /**
   * @remarks
   * Instance IDs of the purchased IP instances. Separate multiple IDs with commas. Instance IDs are returned by the DedicatedIpNonePoolList operation.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx86271,dmipsg15cdc5517xxxxxx696b25f47xxx86272
   */
  buyResourceIds?: string;
  /**
   * @remarks
   * The ID of the IP address pool.
   * 
   * @example
   * 55xxxcff-ff22-4c00-854b-8997xxxxxx3a
   */
  id?: string;
  /**
   * @remarks
   * Specifies whether to update the associated IP addresses. Set the value to true.
   * 
   * @example
   * true
   */
  updateResource?: boolean;
  static names(): { [key: string]: string } {
    return {
      buyResourceIds: 'BuyResourceIds',
      id: 'Id',
      updateResource: 'UpdateResource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyResourceIds: 'string',
      id: 'string',
      updateResource: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

