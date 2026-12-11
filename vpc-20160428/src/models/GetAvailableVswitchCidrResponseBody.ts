// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAvailableVSwitchCidrResponseBodyAvailableCidrs extends $dara.Model {
  /**
   * @remarks
   * The available vSwitch CIDR block.
   * 
   * @example
   * 172.16.0.0/24
   */
  cidrBlock?: string;
  /**
   * @remarks
   * The instance ID of the IPAM applicable scope.
   * 
   * If the specified VPC is in an IPAM applicable scope where vSwitch conflict detection is enabled, this information is included in the response.
   * 
   * @example
   * ipam-scope-glfmcyldpm8lsy****
   */
  ipamScopeId?: string;
  static names(): { [key: string]: string } {
    return {
      cidrBlock: 'CidrBlock',
      ipamScopeId: 'IpamScopeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidrBlock: 'string',
      ipamScopeId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAvailableVSwitchCidrResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of available vSwitch CIDR blocks.
   */
  availableCidrs?: GetAvailableVSwitchCidrResponseBodyAvailableCidrs[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C6532AA8-D0F7-497F-A8EE-094126D441F5
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: string;
  static names(): { [key: string]: string } {
    return {
      availableCidrs: 'AvailableCidrs',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableCidrs: { 'type': 'array', 'itemType': GetAvailableVSwitchCidrResponseBodyAvailableCidrs },
      requestId: 'string',
      totalCount: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.availableCidrs)) {
      $dara.Model.validateArray(this.availableCidrs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

