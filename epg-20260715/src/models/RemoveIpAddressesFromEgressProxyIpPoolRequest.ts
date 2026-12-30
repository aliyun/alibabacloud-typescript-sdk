// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveIpAddressesFromEgressProxyIpPoolRequestZoneMappingsIpAddresses extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic IP address (EIP) to be removed. Specify this parameter only when the address type (AddressType) of the IP address pool is Internet.
   * 
   * @example
   * eip-2zep1zbmxnvoyt1vs****
   */
  eipAllocationId?: string;
  /**
   * @remarks
   * The private IPv4 address to be removed. Specify this parameter only when the address type (AddressType) of the IP address pool is Intranet.
   * 
   * @example
   * 192.168.10.1
   */
  privateIpv4Address?: string;
  static names(): { [key: string]: string } {
    return {
      eipAllocationId: 'EipAllocationId',
      privateIpv4Address: 'PrivateIpv4Address',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eipAllocationId: 'string',
      privateIpv4Address: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RemoveIpAddressesFromEgressProxyIpPoolRequestZoneMappings extends $dara.Model {
  /**
   * @remarks
   * The list of IP addresses to be removed.
   * 
   * This parameter is required.
   */
  ipAddresses?: RemoveIpAddressesFromEgressProxyIpPoolRequestZoneMappingsIpAddresses[];
  /**
   * @remarks
   * The zone ID. The zone must already exist in the egress proxy IP address pool.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      ipAddresses: 'IpAddresses',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipAddresses: { 'type': 'array', 'itemType': RemoveIpAddressesFromEgressProxyIpPoolRequestZoneMappingsIpAddresses },
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ipAddresses)) {
      $dara.Model.validateArray(this.ipAddresses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RemoveIpAddressesFromEgressProxyIpPoolRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is different.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values:
   * 
   * - true: prechecks the request without removing addresses from the IP address pool. The system checks whether required parameters are specified, the request format is valid, and the service limits are met. If the request fails the precheck, the corresponding error is returned. If the request passes the precheck, the DryRunOperation error code is returned.
   * - false (default): sends the request. If the request passes the precheck, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress proxy IP address pool from which you want to remove IP addresses.
   * 
   * This parameter is required.
   * 
   * @example
   * eppool-gw80606a59ecc10****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The zone mappings, which are used to specify the zones from which you want to remove IP addresses and the addresses to be removed.
   * 
   * This parameter is required.
   */
  zoneMappings?: RemoveIpAddressesFromEgressProxyIpPoolRequestZoneMappings[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      egressProxyIpPoolId: 'EgressProxyIpPoolId',
      zoneMappings: 'ZoneMappings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      egressProxyIpPoolId: 'string',
      zoneMappings: { 'type': 'array', 'itemType': RemoveIpAddressesFromEgressProxyIpPoolRequestZoneMappings },
    };
  }

  validate() {
    if(Array.isArray(this.zoneMappings)) {
      $dara.Model.validateArray(this.zoneMappings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

