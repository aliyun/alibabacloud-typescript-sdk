// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBinarySecurityPoliciesResponseBodyBinarySecurityPoliciesClusters extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * c316702acdf5f45e1a9dc7fc52f21****
   */
  clusterId?: string;
  /**
   * @remarks
   * The namespaces.
   */
  namespaces?: string[];
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      namespaces: 'Namespaces',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      namespaces: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.namespaces)) {
      $dara.Model.validateArray(this.namespaces);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBinarySecurityPoliciesResponseBodyBinarySecurityPolicies extends $dara.Model {
  /**
   * @remarks
   * The cluster information.
   */
  clusters?: DescribeBinarySecurityPoliciesResponseBodyBinarySecurityPoliciesClusters[];
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * logtail
   */
  name?: string;
  /**
   * @remarks
   * The policy content in JSON format. Valid keys:
   * - **policyMode**: the policy type. Default value: requireAttestor.
   * - **requiredAttestors**: the required attestors.
   * 
   * @example
   * {\"PolicyMode\":\"requireAttestor\",\"RequiredAttestors\":[\"test-xcs-04-11-hhht\"]}
   */
  policy?: { [key: string]: any };
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The policy status. Valid values:
   * - **enabled**: Enabled.
   * - **disabled**: Disabled.
   * 
   * @example
   * enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      clusters: 'Clusters',
      name: 'Name',
      policy: 'Policy',
      remark: 'Remark',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusters: { 'type': 'array', 'itemType': DescribeBinarySecurityPoliciesResponseBodyBinarySecurityPoliciesClusters },
      name: 'string',
      policy: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      remark: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.clusters)) {
      $dara.Model.validateArray(this.clusters);
    }
    if(this.policy) {
      $dara.Model.validateMap(this.policy);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBinarySecurityPoliciesResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The total number of entries returned in a paging query.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page returned in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries per page returned in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned in a paging query.
   * 
   * @example
   * 218
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBinarySecurityPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The security policy information.
   */
  binarySecurityPolicies?: DescribeBinarySecurityPoliciesResponseBodyBinarySecurityPolicies[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeBinarySecurityPoliciesResponseBodyPageInfo;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 1EE7B150-D67E-53FD-A52D-3E8E669A****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      binarySecurityPolicies: 'BinarySecurityPolicies',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      binarySecurityPolicies: { 'type': 'array', 'itemType': DescribeBinarySecurityPoliciesResponseBodyBinarySecurityPolicies },
      pageInfo: DescribeBinarySecurityPoliciesResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.binarySecurityPolicies)) {
      $dara.Model.validateArray(this.binarySecurityPolicies);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

