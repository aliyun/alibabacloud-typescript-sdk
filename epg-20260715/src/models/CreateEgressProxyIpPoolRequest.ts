// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateEgressProxyIpPoolRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * epg
   */
  key?: string;
  /**
   * @remarks
   * The tag value. The value can be up to 256 characters in length, and cannot contain `http://` or `https://`.
   * 
   * @example
   * test
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateEgressProxyIpPoolRequestZoneMappingsIpAddresses extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic IP address (EIP) instance. Specify this parameter only when the AddressType parameter is set to Internet.
   * 
   * @example
   * eip-2zep1zbmxnvoyt1vs****
   */
  eipAllocationId?: string;
  /**
   * @remarks
   * The private network IPv4 address. The address must be an active address in the vSwitch CIDR block. Specify this parameter only when the AddressType parameter is set to Intranet.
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

export class CreateEgressProxyIpPoolRequestZoneMappings extends $dara.Model {
  /**
   * @remarks
   * The list of IP addresses. You can specify up to 100 IP addresses for each zone.
   * 
   * - If the AddressType parameter is set to Internet (public IP address), specify EipAllocationId.
   * 
   * - If the AddressType parameter is set to Intranet (private network address), specify PrivateIpv4Address.
   */
  ipAddresses?: CreateEgressProxyIpPoolRequestZoneMappingsIpAddresses[];
  /**
   * @remarks
   * The number of private IPv4 addresses to be automatically allocated. This parameter takes effect only when the AddressType parameter is set to Intranet. The system automatically allocates the specified number of private IPv4 addresses in the vSwitch corresponding to the zone.
   * 
   * > Note If you specify both PrivateIpv4Address in IpAddresses and IpCount, the number of specified PrivateIpv4Address values cannot exceed the value of IpCount.
   * 
   * @example
   * 12
   */
  ipCount?: number;
  /**
   * @remarks
   * The ID of the vSwitch corresponding to the zone. Private IPv4 addresses are allocated from the CIDR block of the vSwitch.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-0jl8x3ridfqbikax5o****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID. You can call the DescribeZones operation to query the zone information corresponding to the zone ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai-b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      ipAddresses: 'IpAddresses',
      ipCount: 'IpCount',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipAddresses: { 'type': 'array', 'itemType': CreateEgressProxyIpPoolRequestZoneMappingsIpAddresses },
      ipCount: 'number',
      vSwitchId: 'string',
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

export class CreateEgressProxyIpPoolRequest extends $dara.Model {
  /**
   * @remarks
   * The address type of the egress proxy IP pool. The address type cannot be modified after creation. Valid values:
   * 
   * - **Intranet**: private network address. Only private network IPv4 addresses (PrivateIpv4Address) in a vSwitch are supported.
   * 
   * - **Internet**: public IP address. Only elastic IP addresses (EipAllocationId) are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Intranet
   */
  addressType?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The ClientToken parameter supports only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is different.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the egress proxy address pool. The description must be 2 to 256 characters in length and can contain Chinese characters, letters, digits, commas (,), periods (.), semicolons (;), forward slashes (/), at signs (@), underscores (_), and hyphens (-).
   * 
   * @example
   * testIpPool
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run on the request. Valid values:
   * 
   * - **true**: performs a dry run and does not create the egress proxy IP pool. The system checks whether the required parameters are specified, the request format is valid, and the service limits are met. If the request fails the dry run, an error message is returned. If the request passes the dry run, the DryRunOperation error code is returned.
   * 
   * - **false** (default): performs a dry run and sends the request. If the request passes the dry run, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress proxy gateway to which the egress proxy IP pool belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * epg-gw80bb6a94f835db****
   */
  egressProxyGatewayId?: string;
  /**
   * @remarks
   * The name of the egress proxy address pool. The name must be 2 to 128 characters in length. It must start with a letter or a Chinese character and can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * testIpPool
   */
  egressProxyIpPoolName?: string;
  /**
   * @remarks
   * The hash factor used for consistent hash scheduling. This parameter is required when the Scheduler parameter is set to ConsistentHash. Valid values:
   * 
   * - **SourceIP**: source IP address.
   * 
   * - **FiveTuple**: 5-tuple.
   * 
   * - **HttpHeader**: HTTP request header. If this value is used, you must also specify the corresponding HTTP request header name.
   * 
   * @example
   * SourceIP
   */
  hashFactor?: string;
  /**
   * @remarks
   * The name of the custom hash request header. This parameter is required when the HashFactor parameter is set to HttpHeader. The name must be 1 to 128 characters in length.
   * 
   * @example
   * X-Forwarded-For
   */
  hashHeaderName?: string;
  /**
   * @remarks
   * The scheduling algorithm for egress IP addresses, which specifies how an egress IP address is selected from the IP pool. Valid values:
   * 
   * - **Random** (default): random scheduling.
   * 
   * - **ConsistentHash**: consistent hashing. If this value is used, you must specify the HashFactor parameter.
   * 
   * @example
   * Random
   */
  scheduler?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: CreateEgressProxyIpPoolRequestTag[];
  /**
   * @remarks
   * The mappings between zones and vSwitches, which are used to specify the zones, vSwitches, and IP addresses for the deployment of the egress proxy IP pool.
   * 
   * This parameter is required.
   */
  zoneMappings?: CreateEgressProxyIpPoolRequestZoneMappings[];
  static names(): { [key: string]: string } {
    return {
      addressType: 'AddressType',
      clientToken: 'ClientToken',
      description: 'Description',
      dryRun: 'DryRun',
      egressProxyGatewayId: 'EgressProxyGatewayId',
      egressProxyIpPoolName: 'EgressProxyIpPoolName',
      hashFactor: 'HashFactor',
      hashHeaderName: 'HashHeaderName',
      scheduler: 'Scheduler',
      tag: 'Tag',
      zoneMappings: 'ZoneMappings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addressType: 'string',
      clientToken: 'string',
      description: 'string',
      dryRun: 'boolean',
      egressProxyGatewayId: 'string',
      egressProxyIpPoolName: 'string',
      hashFactor: 'string',
      hashHeaderName: 'string',
      scheduler: 'string',
      tag: { 'type': 'array', 'itemType': CreateEgressProxyIpPoolRequestTag },
      zoneMappings: { 'type': 'array', 'itemType': CreateEgressProxyIpPoolRequestZoneMappings },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    if(Array.isArray(this.zoneMappings)) {
      $dara.Model.validateArray(this.zoneMappings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

