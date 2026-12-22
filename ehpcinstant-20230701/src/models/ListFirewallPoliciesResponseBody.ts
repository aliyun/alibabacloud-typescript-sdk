// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFirewallPoliciesResponseBodyFirewallPolicies extends $dara.Model {
  /**
   * @remarks
   * The time when the firewall policy was created.
   * 
   * @example
   * 2026-11-25 16:25:31
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the firewall policy.
   * 
   * @example
   * firewall1
   */
  description?: string;
  /**
   * @remarks
   * The ID of the firewall policy.
   * 
   * @example
   * fw-xxx
   */
  firewallPolicyId?: string;
  /**
   * @remarks
   * The firewall policy name.
   * 
   * @example
   * firewall1
   */
  name?: string;
  /**
   * @remarks
   * The status of the firewall policy.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The time when the firewall policy was updated.
   * 
   * @example
   * 2026-11-25 16:25:31
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      firewallPolicyId: 'FirewallPolicyId',
      name: 'Name',
      status: 'Status',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      firewallPolicyId: 'string',
      name: 'string',
      status: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFirewallPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The firewall policy array.
   */
  firewallPolicies?: ListFirewallPoliciesResponseBodyFirewallPolicies[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 896D338C-E4F4-41EC-A154-D605E5DE****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the query conditions. This parameter is optional and is not returned by default.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      firewallPolicies: 'FirewallPolicies',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firewallPolicies: { 'type': 'array', 'itemType': ListFirewallPoliciesResponseBodyFirewallPolicies },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.firewallPolicies)) {
      $dara.Model.validateArray(this.firewallPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

