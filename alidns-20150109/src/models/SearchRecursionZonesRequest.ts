// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchRecursionZonesRequestEffectiveScopes extends $dara.Model {
  /**
   * @remarks
   * The effective scope type. Valid values:
   * - account: account.
   * 
   * @example
   * account
   */
  effectiveType?: string;
  /**
   * @remarks
   * The list of effective scopes, which corresponds to the effective type. For the account type, this parameter corresponds to the list of account IDs of users who use recursive resolution.
   * 
   * @example
   * [20003]
   */
  scope?: string[];
  static names(): { [key: string]: string } {
    return {
      effectiveType: 'EffectiveType',
      scope: 'Scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effectiveType: 'string',
      scope: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.scope)) {
      $dara.Model.validateArray(this.scope);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchRecursionZonesRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order. Valid values:
   * - asc: ascending order.
   * - desc: descending order.
   * 
   * @example
   * asc
   */
  direction?: string;
  /**
   * @remarks
   * The list of effective scopes.
   */
  effectiveScopes?: SearchRecursionZonesRequestEffectiveScopes[];
  /**
   * @remarks
   * The number of entries to return per query. Valid values: **1** to **100**. Default value: **20**.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query.
   * 
   * @example
   * 4698691
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values:
   * - UpdateTime: update time.
   * - RecordCount: number of DNS records.
   * 
   * @example
   * default
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number. Pages start from **1**. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in the paging Settings for a paged query. Maximum value: 100. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The description of the address pool. Fuzzy search is supported for the description.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The domain name (zone name).
   * 
   * @example
   * cheng.suow.cc
   */
  zoneName?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      effectiveScopes: 'EffectiveScopes',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      remark: 'Remark',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      effectiveScopes: { 'type': 'array', 'itemType': SearchRecursionZonesRequestEffectiveScopes },
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      remark: 'string',
      zoneName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.effectiveScopes)) {
      $dara.Model.validateArray(this.effectiveScopes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

