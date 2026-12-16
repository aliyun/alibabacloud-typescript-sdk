// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryShowResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The operation checked during authentication.
   * 
   * @example
   * polardbx:QueryShow
   */
  authAction?: string;
  /**
   * @remarks
   * The type of the identity that initiated the call.
   * 
   * @example
   * SubUser
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The encoded message used for RAM permission diagnostics.
   * 
   * @example
   * AQIBIAAAAMDAbkn...jHF4TLvjT8hp17I0RFKObkV4=
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The type of the permission denial.
   * 
   * @example
   * ImplicitDeny
   */
  noPermissionType?: string;
  /**
   * @remarks
   * The type of the policy that caused the denial.
   * 
   * @example
   * AccountLevelIdentityBasedPolicy
   */
  policyType?: string;
  static names(): { [key: string]: string } {
    return {
      authAction: 'AuthAction',
      authPrincipalType: 'AuthPrincipalType',
      encodedDiagnosticMessage: 'EncodedDiagnosticMessage',
      noPermissionType: 'NoPermissionType',
      policyType: 'PolicyType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authAction: 'string',
      authPrincipalType: 'string',
      encodedDiagnosticMessage: 'string',
      noPermissionType: 'string',
      policyType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryShowResponseBody extends $dara.Model {
  /**
   * @remarks
   * The diagnostic details returned when the request is denied by the permission check.
   */
  accessDeniedDetail?: QueryShowResponseBodyAccessDeniedDetail;
  /**
   * @remarks
   * The results on the current page. Each object in the array represents a row, and the field names are the column names returned by the kernel. The columns vary based on the query type and Milvus version. SQL NULL values are represented as the character string `"null"`. If no results are found, an empty array is returned.
   */
  data?: { [key: string]: any }[];
  /**
   * @remarks
   * The message returned for the call. This parameter can be an empty string if the call is successful.
   * 
   * @example
   * Unable to connect to the instance
   */
  message?: string;
  /**
   * @remarks
   * The page number returned in the current response.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of rows per page for the current request.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID, which is used to troubleshoot the call.
   * 
   * @example
   * 1090E608-D26F-5A08-BAE3-80D350E9FE20
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of rows returned for the current query.
   * 
   * @example
   * 1
   */
  totalNumber?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalNumber: 'TotalNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: QueryShowResponseBodyAccessDeniedDetail,
      data: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalNumber: 'number',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

