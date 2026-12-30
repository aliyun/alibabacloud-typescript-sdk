// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEgressProxyIpPoolsResponseBodyEgressProxyIpPoolsTags extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length, and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value. The value can be up to 256 characters in length, and cannot contain `http://` or `https://`.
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

export class ListEgressProxyIpPoolsResponseBodyEgressProxyIpPools extends $dara.Model {
  /**
   * @remarks
   * The address type of the egress proxy IP pool. Valid values:
   * 
   * - **Intranet**: Private network address. Only private network IPv4 addresses (PrivateIpv4Address) in a vSwitch can be added.
   * 
   * - **Internet**: Public IP address. Only elastic IP addresses (EipAllocationId) can be added.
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
   * The description of the egress proxy IP pool. The description must be 2 to 256 characters in length and can contain letters and Chinese characters. It can also contain digits, commas (,), periods (.), semicolons (;), forward slashes (/), at signs (@), underscores (_), and hyphens (-).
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
   * - **SourceIP**: Source IP address.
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
   * The scheduling algorithm for egress IP addresses, which determines how an egress IP address is selected from the IP pool. Valid values:
   * 
   * - **Random**: Random scheduling.
   * 
   * - **ConsistentHash**: Consistent hashing. If this value is used, the HashFactor parameter is also returned.
   * 
   * @example
   * Random
   */
  scheduler?: string;
  /**
   * @remarks
   * The status of the egress proxy IP pool. Valid values:
   * 
   * - **Provisioning**: The IP pool is being created.
   * 
   * - **Available**: The IP pool is available.
   * 
   * - **Configuring**: The IP pool is being modified.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: ListEgressProxyIpPoolsResponseBodyEgressProxyIpPoolsTags[];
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
      scheduler: 'Scheduler',
      status: 'Status',
      tags: 'Tags',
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
      scheduler: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': ListEgressProxyIpPoolsResponseBodyEgressProxyIpPoolsTags },
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEgressProxyIpPoolsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of egress proxy IP pools.
   */
  egressProxyIpPools?: ListEgressProxyIpPoolsResponseBodyEgressProxyIpPools[];
  /**
   * @remarks
   * The maximum number of entries returned per page in the current query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * 
   * - If NextToken is empty, no next query is required.
   * - If NextToken has a value, the value is the token for the next query.
   * 
   * @example
   * caeba0bbb2be03f8****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C79118A9-CA6D-5359-B53E-111BE8A03DCF
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of egress proxy IP pools that meet the conditions.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      egressProxyIpPools: 'EgressProxyIpPools',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyIpPools: { 'type': 'array', 'itemType': ListEgressProxyIpPoolsResponseBodyEgressProxyIpPools },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyIpPools)) {
      $dara.Model.validateArray(this.egressProxyIpPools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

