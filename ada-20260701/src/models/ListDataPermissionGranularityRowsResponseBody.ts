// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataPermissionGranularityRowsResponseBodyRowsMatchedPrincipals extends $dara.Model {
  /**
   * @remarks
   * The display name of the member.
   * 
   * @example
   * Zhang San
   */
  displayName?: string;
  /**
   * @remarks
   * The stable principal_id of the member in ADA.
   * 
   * @example
   * ada-1000000000000001
   */
  principalId?: string;
  /**
   * @remarks
   * The principal type of the member. Valid values: User, RamRole.
   * 
   * @example
   * User
   */
  principalType?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'DisplayName',
      principalId: 'PrincipalId',
      principalType: 'PrincipalType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      principalId: 'string',
      principalType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataPermissionGranularityRowsResponseBodyRows extends $dara.Model {
  /**
   * @remarks
   * The identifier of the business system user to which the authorization row belongs.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * The dynamic key-value pairs with the dimension code as the key and the dimension authorization value (text or 64-bit integer) as the value.
   * 
   * @example
   * {"region_code":"华东","brand_id":1001}
   */
  dimensions?: { [key: string]: any };
  /**
   * @remarks
   * The request ID when the authorization row was last written.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  lastRequestId?: string;
  /**
   * @remarks
   * The list of summaries of ADA members that have established identity mappings with the business system user ID.
   * 
   * @example
   * [{"PrincipalType":"User","PrincipalId":"ada-1000000000000001","DisplayName":"张三"}]
   */
  matchedPrincipals?: ListDataPermissionGranularityRowsResponseBodyRowsMatchedPrincipals[];
  /**
   * @remarks
   * The descriptive text used for display and search positioning, which is not involved in row-level filtering of the data table.
   * 
   * @example
   * Store authorization for the East China region
   */
  remark?: string;
  /**
   * @remarks
   * The last update time of the authorization row, in the UNIX millisecond timestamp format.
   * 
   * @example
   * 1788332400000
   */
  updatedAtMs?: number;
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      dimensions: 'Dimensions',
      lastRequestId: 'LastRequestId',
      matchedPrincipals: 'MatchedPrincipals',
      remark: 'Remark',
      updatedAtMs: 'UpdatedAtMs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      dimensions: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      lastRequestId: 'string',
      matchedPrincipals: { 'type': 'array', 'itemType': ListDataPermissionGranularityRowsResponseBodyRowsMatchedPrincipals },
      remark: 'string',
      updatedAtMs: 'number',
    };
  }

  validate() {
    if(this.dimensions) {
      $dara.Model.validateMap(this.dimensions);
    }
    if(Array.isArray(this.matchedPrincipals)) {
      $dara.Model.validateArray(this.matchedPrincipals);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataPermissionGranularityRowsResponseBodySlots extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow the use of * to wildcard all values. This can be enabled only for dimensions of the text type.
   * 
   * @example
   * true
   */
  allowWildcard?: boolean;
  /**
   * @remarks
   * The data type of the dimension column. Valid values: text, bigint.
   * 
   * @example
   * text
   */
  dataType?: string;
  /**
   * @remarks
   * The name of the dimension column in the managed authorization table.
   * 
   * @example
   * region_code
   */
  key?: string;
  /**
   * @remarks
   * The Chinese name of the dimension for display purposes.
   * 
   * @example
   * 销售大区
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      allowWildcard: 'AllowWildcard',
      dataType: 'DataType',
      key: 'Key',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowWildcard: 'boolean',
      dataType: 'string',
      key: 'string',
      label: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataPermissionGranularityRowsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the permission granularity corresponding to the current query.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
  /**
   * @remarks
   * The full name of the managed authorization table in the current database.
   * 
   * @example
   * ada_security.perm_dpgran_01j8example001
   */
  managedTableName?: string;
  /**
   * @remarks
   * The actual number of entries per page used in the current paged query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The opaque token used to query the next page. An empty string indicates the last page.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used to associate the request with server logs.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * Each item includes customer_user_id, matched_principals, dimensions, remark, last_request_id, and updated_at_ms.
   * 
   * @example
   * [{"CustomerUserId":"emp_001","MatchedPrincipals":[{"PrincipalType":"User","PrincipalId":"ada-1000000000000001","DisplayName":"张三"}],"Dimensions":{"region_code":"华东","brand_id":1001},"Remark":"华东大区门店授权","LastRequestId":"0A1B2C3D-4E5F-6789-ABCD-EF0123456789","UpdatedAtMs":1788332400000}]
   */
  rows?: ListDataPermissionGranularityRowsResponseBodyRows[];
  /**
   * @remarks
   * The array of permission dimension definitions for the granularity, including key, label, data_type, and allow_wildcard.
   * 
   * @example
   * [{"Key":"region_code","Label":"销售大区","DataType":"text","AllowWildcard":true},{"Key":"brand_id","Label":"品牌编号","DataType":"bigint","AllowWildcard":false}]
   */
  slots?: ListDataPermissionGranularityRowsResponseBodySlots[];
  /**
   * @remarks
   * The total number of authorization data entries that match the current filter conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      granularityId: 'GranularityId',
      managedTableName: 'ManagedTableName',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      rows: 'Rows',
      slots: 'Slots',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      granularityId: 'string',
      managedTableName: 'string',
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      rows: { 'type': 'array', 'itemType': ListDataPermissionGranularityRowsResponseBodyRows },
      slots: { 'type': 'array', 'itemType': ListDataPermissionGranularityRowsResponseBodySlots },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    if(Array.isArray(this.slots)) {
      $dara.Model.validateArray(this.slots);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

