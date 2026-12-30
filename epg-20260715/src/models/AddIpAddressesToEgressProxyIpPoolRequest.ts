// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AddIpAddressesToEgressProxyIpPoolRequestZoneMappingsIpAddresses extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic IP address (EIP). Specify this parameter only when the address type (AddressType) of the IP address pool is Internet.
   * 
   * @example
   * eip-2zep1zbmxnvoyt1vsj****
   */
  eipAllocationId?: string;
  /**
   * @remarks
   * The private IPv4 address. The address must be an active address within the vSwitch CIDR block. Specify this parameter only when the address type (AddressType) of the IP address pool is Intranet.
   * 
   * @example
   * 172.16.1.1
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

export class AddIpAddressesToEgressProxyIpPoolRequestZoneMappings extends $dara.Model {
  /**
   * @remarks
   * The list of IP addresses to be added.
   */
  ipAddresses?: AddIpAddressesToEgressProxyIpPoolRequestZoneMappingsIpAddresses[];
  /**
   * @remarks
   * The number of private IPv4 addresses to be automatically allocated. This parameter takes effect only when the address type (AddressType) of the IP address pool is Intranet. The system automatically allocates the specified number of active private IPv4 addresses in the vSwitch that corresponds to the zone.
   * 
   * > Note: For each zone mapping of a private IP address pool, you must specify at least one of PrivateIpv4Address in IpAddresses and IpCount. If you specify both PrivateIpv4Address in IpAddresses and IpCount, the number of specified PrivateIpv4Address values cannot exceed the value of IpCount.
   * 
   * @example
   * 2
   */
  ipCount?: number;
  /**
   * @remarks
   * The zone ID. The zone must be an existing zone of the egress proxy IP address pool.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-g
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      ipAddresses: 'IpAddresses',
      ipCount: 'IpCount',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipAddresses: { 'type': 'array', 'itemType': AddIpAddressesToEgressProxyIpPoolRequestZoneMappingsIpAddresses },
      ipCount: 'number',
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

export class AddIpAddressesToEgressProxyIpPoolRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > Note: If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request is unique.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values:
   * 
   * - true: Sends a precheck request. The system does not add IP addresses to the egress IP address pool. The system checks items such as whether the required parameters are specified, the request format, and the service limits. If the request fails the precheck, the corresponding error is returned. If the request passes the precheck, the DryRunOperation error code is returned.
   * - false (default): Sends a regular request. If the request passes the precheck, the HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress proxy IP address pool to which you want to add IP addresses.
   * 
   * This parameter is required.
   * 
   * @example
   * eppool-gw80606a59ecc10****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The zone mappings, which are used to specify the zones in which you want to add IP addresses and the IP addresses to be added. The zones must be existing zones of the egress proxy IP address pool.
   * 
   * This parameter is required.
   */
  zoneMappings?: AddIpAddressesToEgressProxyIpPoolRequestZoneMappings[];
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
      zoneMappings: { 'type': 'array', 'itemType': AddIpAddressesToEgressProxyIpPoolRequestZoneMappings },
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

