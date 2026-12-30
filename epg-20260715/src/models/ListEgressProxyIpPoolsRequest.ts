// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEgressProxyIpPoolsRequestTag extends $dara.Model {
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

export class ListEgressProxyIpPoolsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters by egress proxy gateway ID.
   */
  egressProxyGatewayIds?: string[];
  /**
   * @remarks
   * Filters by egress proxy IP pool ID.
   */
  egressProxyIpPoolIds?: string[];
  /**
   * @remarks
   * Filters by egress proxy IP pool name.
   */
  egressProxyIpPoolNames?: string[];
  /**
   * @remarks
   * The maximum number of entries to return per page during paging. Valid values: 1 to 1000. Default value: 20.
   * 
   * @example
   * 12
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * 
   * - For the first query or when no next query is required, leave this parameter empty.
   * - If a next query is required, set this parameter to the NextToken value returned from the previous API call.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXG****
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of entries to skip during paging. Default value: 0.
   * 
   * @example
   * 1
   */
  skip?: number;
  /**
   * @remarks
   * Filters by the status of the egress proxy IP pool.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * Filters by tag.
   */
  tag?: ListEgressProxyIpPoolsRequestTag[];
  static names(): { [key: string]: string } {
    return {
      egressProxyGatewayIds: 'EgressProxyGatewayIds',
      egressProxyIpPoolIds: 'EgressProxyIpPoolIds',
      egressProxyIpPoolNames: 'EgressProxyIpPoolNames',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      skip: 'Skip',
      status: 'Status',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyGatewayIds: { 'type': 'array', 'itemType': 'string' },
      egressProxyIpPoolIds: { 'type': 'array', 'itemType': 'string' },
      egressProxyIpPoolNames: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      nextToken: 'string',
      skip: 'number',
      status: 'string',
      tag: { 'type': 'array', 'itemType': ListEgressProxyIpPoolsRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyGatewayIds)) {
      $dara.Model.validateArray(this.egressProxyGatewayIds);
    }
    if(Array.isArray(this.egressProxyIpPoolIds)) {
      $dara.Model.validateArray(this.egressProxyIpPoolIds);
    }
    if(Array.isArray(this.egressProxyIpPoolNames)) {
      $dara.Model.validateArray(this.egressProxyIpPoolNames);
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

