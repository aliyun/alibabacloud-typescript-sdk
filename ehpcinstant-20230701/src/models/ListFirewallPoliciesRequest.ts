// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFirewallPoliciesRequestFilter extends $dara.Model {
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
   * The name of the firewall.
   * 
   * @example
   * firewall1
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      firewallPolicyId: 'FirewallPolicyId',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firewallPolicyId: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFirewallPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The filter conditions for the query.
   */
  filter?: ListFirewallPoliciesRequestFilter;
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
   * The number of entries to return on each page for a paging query. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      filter: 'Filter',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filter: ListFirewallPoliciesRequestFilter,
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    if(this.filter && typeof (this.filter as any).validate === 'function') {
      (this.filter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

