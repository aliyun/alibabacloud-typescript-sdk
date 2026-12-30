// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEgressProxyGatewaysResponseBodyEgressProxyGatewaysTags extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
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

export class ListEgressProxyGatewaysResponseBodyEgressProxyGateways extends $dara.Model {
  /**
   * @remarks
   * The time when the egress proxy gateway instance was created. The time is displayed in UTC in the `YYYY-MM-DDThh:mm:ssZ` format.
   * 
   * @example
   * 2022-07-02T02:49:05Z
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the default egress IP pool for the egress proxy gateway instance. Traffic that does not match any egress rules uses the default egress IP pool.
   * 
   * @example
   * eppool-gw80d96a96ca0b00****
   */
  defaultEgressProxyIpPoolId?: string;
  /**
   * @remarks
   * The description of the egress proxy gateway instance. The description must be 2 to 256 characters in length and can contain Chinese characters, letters, digits, commas (,), periods (.), semicolons (;), forward slashes (/), at signs (@), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress proxy configuration associated with the egress proxy gateway instance.
   * 
   * @example
   * epc-uf609a6a8fdf9f4****
   */
  egressProxyConfigurationId?: string;
  /**
   * @remarks
   * The ID of the egress proxy gateway instance.
   * 
   * @example
   * epg-gw80bb6a94f835db****
   */
  egressProxyGatewayId?: string;
  /**
   * @remarks
   * The name of the egress proxy gateway instance. The name must be 2 to 128 characters in length and must start with a letter or a Chinese character. It can contain Chinese characters, letters, digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyGatewayName?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmypqurk****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The status of the egress proxy gateway instance. Valid values:
   * 
   * - **Provisioning**: The instance is being created.
   * 
   * - **Active**: The instance is running.
   * 
   * - **Configuring**: The instance is being reconfigured.
   * 
   * - **Inactive**: The instance is stopped.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: ListEgressProxyGatewaysResponseBodyEgressProxyGatewaysTags[];
  /**
   * @remarks
   * The ID of the VPC to which the egress proxy gateway instance belongs.
   * 
   * @example
   * vpc-m5e03az9xwn6siqft****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      defaultEgressProxyIpPoolId: 'DefaultEgressProxyIpPoolId',
      description: 'Description',
      egressProxyConfigurationId: 'EgressProxyConfigurationId',
      egressProxyGatewayId: 'EgressProxyGatewayId',
      egressProxyGatewayName: 'EgressProxyGatewayName',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      tags: 'Tags',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      defaultEgressProxyIpPoolId: 'string',
      description: 'string',
      egressProxyConfigurationId: 'string',
      egressProxyGatewayId: 'string',
      egressProxyGatewayName: 'string',
      resourceGroupId: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': ListEgressProxyGatewaysResponseBodyEgressProxyGatewaysTags },
      vpcId: 'string',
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

export class ListEgressProxyGatewaysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of egress proxy gateway instances.
   */
  egressProxyGateways?: ListEgressProxyGatewaysResponseBodyEgressProxyGateways[];
  /**
   * @remarks
   * The maximum number of entries returned for this request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to retrieve the next page of results. Valid values:
   * 
   * - If NextToken is empty, no subsequent query is required.
   * - If NextToken is returned, the value indicates the token used to start the next query.
   * 
   * @example
   * FFmyTO70tTpLG6I4FmYAXGKPd****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A05AB6-3B8A-561C-8CC6-D061498BDEBC
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of egress proxy gateway instances that meet the query conditions.
   * 
   * @example
   * 4
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      egressProxyGateways: 'EgressProxyGateways',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyGateways: { 'type': 'array', 'itemType': ListEgressProxyGatewaysResponseBodyEgressProxyGateways },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyGateways)) {
      $dara.Model.validateArray(this.egressProxyGateways);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

