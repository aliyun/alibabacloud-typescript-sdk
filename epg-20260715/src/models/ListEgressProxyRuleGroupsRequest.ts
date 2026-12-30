// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEgressProxyRuleGroupsRequestTag extends $dara.Model {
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

export class ListEgressProxyRuleGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of egress proxy rule group IDs.
   */
  egressProxyRuleGroupIds?: string[];
  /**
   * @remarks
   * The list of egress proxy rule group names.
   */
  egressProxyRuleGroupNames?: string[];
  /**
   * @remarks
   * The maximum number of entries per page. Valid values: 0 to 1000. Default value: 20.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * 
   * - Leave this parameter empty for the first query or when no next query is required.
   * - If a next query is required, set the value to the NextToken value returned by the previous API call.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXGKPd****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmwk2r5tq****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of entries to skip. The value must be greater than or equal to 0. Default value: 0.
   * 
   * @example
   * 0
   */
  skip?: number;
  /**
   * @remarks
   * Filters the results by the status of the egress proxy rule group. Valid values:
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
   * The list of tags used to filter the results.
   */
  tag?: ListEgressProxyRuleGroupsRequestTag[];
  static names(): { [key: string]: string } {
    return {
      egressProxyRuleGroupIds: 'EgressProxyRuleGroupIds',
      egressProxyRuleGroupNames: 'EgressProxyRuleGroupNames',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      resourceGroupId: 'ResourceGroupId',
      skip: 'Skip',
      status: 'Status',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyRuleGroupIds: { 'type': 'array', 'itemType': 'string' },
      egressProxyRuleGroupNames: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      nextToken: 'string',
      resourceGroupId: 'string',
      skip: 'number',
      status: 'string',
      tag: { 'type': 'array', 'itemType': ListEgressProxyRuleGroupsRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyRuleGroupIds)) {
      $dara.Model.validateArray(this.egressProxyRuleGroupIds);
    }
    if(Array.isArray(this.egressProxyRuleGroupNames)) {
      $dara.Model.validateArray(this.egressProxyRuleGroupNames);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

