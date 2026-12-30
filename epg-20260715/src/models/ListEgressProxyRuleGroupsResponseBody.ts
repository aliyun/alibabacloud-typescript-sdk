// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsForwardPolicyUpstreamProxies extends $dara.Model {
  /**
   * @remarks
   * The ID of the upstream proxy.
   * 
   * @example
   * epus-bp1ab2cd3ef4gh****
   */
  egressProxyUpstreamId?: string;
  static names(): { [key: string]: string } {
    return {
      egressProxyUpstreamId: 'EgressProxyUpstreamId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyUpstreamId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsForwardPolicy extends $dara.Model {
  /**
   * @remarks
   * The forwarding mode. Valid values: Direct (direct forwarding) and UpstreamProxy (forwarding through an upstream proxy).
   * 
   * @example
   * Direct
   */
  mode?: string;
  /**
   * @remarks
   * The list of associated upstream proxies.
   */
  upstreamProxies?: ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsForwardPolicyUpstreamProxies[];
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      upstreamProxies: 'UpstreamProxies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      upstreamProxies: { 'type': 'array', 'itemType': ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsForwardPolicyUpstreamProxies },
    };
  }

  validate() {
    if(Array.isArray(this.upstreamProxies)) {
      $dara.Model.validateArray(this.upstreamProxies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsTags extends $dara.Model {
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

export class ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroups extends $dara.Model {
  /**
   * @remarks
   * The time when the egress proxy rule group was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2026-08-06T03:18:12Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the egress proxy rule group. The description must be 2 to 256 characters in length, and can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress IP pool associated with the egress proxy rule group.
   * 
   * @example
   * eppool-2ze06f6a9a2067ae****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The ID of the egress proxy rule group.
   * 
   * @example
   * eprg-uf60966a9633667c****
   */
  egressProxyRuleGroupId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule group. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyRuleGroupName?: string;
  /**
   * @remarks
   * The forwarding policy. This field is not returned when the forwarding mode is Direct and no upstream proxy is associated.
   */
  forwardPolicy?: ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsForwardPolicy;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmwj4y6s7***
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The status of the egress proxy rule group. Valid values:
   * 
   * - **Provisioning**: being created
   * 
   * - **Available**: available
   * 
   * - **Configuring**: being modified
   * 
   * - **Attaching**: being associated
   * 
   * - **Detaching**: being disassociated
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsTags[];
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      egressProxyIpPoolId: 'EgressProxyIpPoolId',
      egressProxyRuleGroupId: 'EgressProxyRuleGroupId',
      egressProxyRuleGroupName: 'EgressProxyRuleGroupName',
      forwardPolicy: 'ForwardPolicy',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      egressProxyIpPoolId: 'string',
      egressProxyRuleGroupId: 'string',
      egressProxyRuleGroupName: 'string',
      forwardPolicy: ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsForwardPolicy,
      resourceGroupId: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroupsTags },
    };
  }

  validate() {
    if(this.forwardPolicy && typeof (this.forwardPolicy as any).validate === 'function') {
      (this.forwardPolicy as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEgressProxyRuleGroupsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of egress proxy rule groups.
   */
  egressProxyRuleGroups?: ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroups[];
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
   * The token for the next query. Valid values:
   * 
   * - If NextToken is empty, no next query is required.
   * - If NextToken has a value, the value is the token used to start the next query.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXGKPd****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 01A05AB5-5BED-56ED-8EE9-304FBC2F8537
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of egress proxy rule groups that meet the query conditions.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      egressProxyRuleGroups: 'EgressProxyRuleGroups',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyRuleGroups: { 'type': 'array', 'itemType': ListEgressProxyRuleGroupsResponseBodyEgressProxyRuleGroups },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyRuleGroups)) {
      $dara.Model.validateArray(this.egressProxyRuleGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

