// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEgressProxyIpPoolAttributeResponseBodyTags extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length, cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value. The value can be up to 256 characters in length and cannot contain `http://` or `https://`.
   * 
   * @example
   * testValue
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

export class GetEgressProxyIpPoolAttributeResponseBodyZoneMappingsIpAddresses extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic IP address (EIP) instance. This parameter is returned when the AddressType parameter is set to Internet.
   * 
   * @example
   * eip-2zep1zbmxnvoyt1vsj****
   */
  eipAllocationId?: string;
  /**
   * @remarks
   * The private IPv4 address. When the AddressType parameter is set to Intranet, this is a private IPv4 address within the vSwitch CIDR block.
   * 
   * @example
   * 192.168.10.1
   */
  privateIpv4Address?: string;
  /**
   * @remarks
   * The public IPv4 address. When the AddressType parameter is set to Internet, this is the public IPv4 address that corresponds to the elastic IP address (EIP).
   * 
   * @example
   * 48.101.2.1
   */
  publicIpv4Address?: string;
  static names(): { [key: string]: string } {
    return {
      eipAllocationId: 'EipAllocationId',
      privateIpv4Address: 'PrivateIpv4Address',
      publicIpv4Address: 'PublicIpv4Address',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eipAllocationId: 'string',
      privateIpv4Address: 'string',
      publicIpv4Address: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyIpPoolAttributeResponseBodyZoneMappings extends $dara.Model {
  /**
   * @remarks
   * The list of IP addresses in the zone.
   */
  ipAddresses?: GetEgressProxyIpPoolAttributeResponseBodyZoneMappingsIpAddresses[];
  /**
   * @remarks
   * The ID of the vSwitch that corresponds to the zone. Private IPv4 addresses are allocated from the CIDR block of this vSwitch.
   * 
   * @example
   * vsw-uf64h3tjn2xsd94mb****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID. You can call the DescribeZones operation to query information about zones in a region.
   * 
   * @example
   * cn-guangzhou-b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      ipAddresses: 'IpAddresses',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipAddresses: { 'type': 'array', 'itemType': GetEgressProxyIpPoolAttributeResponseBodyZoneMappingsIpAddresses },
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

export class GetEgressProxyIpPoolAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The address type of the egress proxy IP pool. Valid values:
   * 
   * - **Intranet**: private IP address. Only private IPv4 addresses (PrivateIpv4Address) within a vSwitch can be added.
   * 
   * - **Internet**: public IP address. Only elastic IP addresses (EipAllocationId) can be added.
   * 
   * @example
   * Intranet
   */
  addressType?: string;
  /**
   * @remarks
   * The time when the egress proxy IP pool was created. The time is displayed in UTC in the `YYYY-MM-DDThh:mm:ssZ` format.
   * 
   * @example
   * 2022-07-02T02:49:05Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the egress proxy IP pool. The description must be 2 to 256 characters in length and can contain Chinese characters and letters. It can also contain digits, commas (,), periods (.), semicolons (;), forward slashes (/), at signs (@), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress proxy gateway to which the egress proxy IP pool belongs.
   * 
   * @example
   * epg-gw80bb6a94f835db****
   */
  egressProxyGatewayId?: string;
  /**
   * @remarks
   * The ID of the egress proxy IP pool.
   * 
   * @example
   * eppool-gw80d96a96ca0b00****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The name of the egress proxy IP pool. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyIpPoolName?: string;
  /**
   * @remarks
   * The hash factor used for consistent hashing scheduling. This parameter is returned only when the Scheduler parameter is set to ConsistentHash. Valid values:
   * 
   * - **SourceIP**: source IP address.
   * 
   * - **FiveTuple**: 5-tuple.
   * 
   * - **HttpHeader**: HTTP request header.
   * 
   * @example
   * SourceIP
   */
  hashFactor?: string;
  /**
   * @remarks
   * The name of the custom hash request header. This parameter is returned only when the HashFactor parameter is set to HttpHeader.
   * 
   * @example
   * X-Forwarded-For
   */
  hashHeaderName?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A05AB8-D4FC-5B68-B645-5BA513A94F36
   */
  requestId?: string;
  /**
   * @remarks
   * The scheduling algorithm for egress IP addresses, which determines how an egress IP address is selected from the IP pool. Valid values:
   * 
   * - **Random**: random scheduling.
   * 
   * - **ConsistentHash**: consistent hashing. If this value is used, the hash factor HashFactor is also returned.
   * 
   * @example
   * Random
   */
  scheduler?: string;
  /**
   * @remarks
   * The status of the egress proxy IP pool. Valid values:
   * 
   * - **Provisioning**: The pool is being created.
   * 
   * - **Available**: The pool is available.
   * 
   * - **Configuring**: The pool is being reconfigured.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: GetEgressProxyIpPoolAttributeResponseBodyTags[];
  /**
   * @remarks
   * The list of zone and vSwitch mappings for the egress proxy IP pool, including the IP addresses in each zone.
   */
  zoneMappings?: GetEgressProxyIpPoolAttributeResponseBodyZoneMappings[];
  static names(): { [key: string]: string } {
    return {
      addressType: 'AddressType',
      createTime: 'CreateTime',
      description: 'Description',
      egressProxyGatewayId: 'EgressProxyGatewayId',
      egressProxyIpPoolId: 'EgressProxyIpPoolId',
      egressProxyIpPoolName: 'EgressProxyIpPoolName',
      hashFactor: 'HashFactor',
      hashHeaderName: 'HashHeaderName',
      requestId: 'RequestId',
      scheduler: 'Scheduler',
      status: 'Status',
      tags: 'Tags',
      zoneMappings: 'ZoneMappings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addressType: 'string',
      createTime: 'string',
      description: 'string',
      egressProxyGatewayId: 'string',
      egressProxyIpPoolId: 'string',
      egressProxyIpPoolName: 'string',
      hashFactor: 'string',
      hashHeaderName: 'string',
      requestId: 'string',
      scheduler: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': GetEgressProxyIpPoolAttributeResponseBodyTags },
      zoneMappings: { 'type': 'array', 'itemType': GetEgressProxyIpPoolAttributeResponseBodyZoneMappings },
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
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

