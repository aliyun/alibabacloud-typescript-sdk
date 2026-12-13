// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryShowResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The operation checked in this authentication.
   * 
   * @example
   * polardbx:QueryShow
   */
  authAction?: string;
  /**
   * @remarks
   * The identity type that initiated the call.
   * 
   * @example
   * SubUser
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The encoded information used for RAM permission diagnostics.
   * 
   * @example
   * AQIBIAAAAMDAbkn...jHF4TLvjT8hp17I0RFKObkV4=
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The permission denial type.
   * 
   * @example
   * ImplicitDeny
   */
  noPermissionType?: string;
  /**
   * @remarks
   * The policy type that caused the denial.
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
   * The diagnostic details returned when the request is denied by permission verification.
   */
  accessDeniedDetail?: QueryShowResponseBodyAccessDeniedDetail;
  /**
   * @remarks
   * The results of the current page. Each object in the array represents a row, and the field names use the column names returned by the kernel. The columns vary with the query type and kernel version. SQL NULL is represented as the string `"null"`. An empty array is returned when the result is empty.
   */
  data?: { [key: string]: any }[];
  /**
   * @remarks
   * The description of the call result. It can be an empty string when the call is successful.
   * 
   * @example
   * Unable to connect to the instance
   */
  message?: string;
  /**
   * @remarks
   * The page number returned in this call.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of rows per page for this request.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID, used to troubleshoot this call.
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
   * The total number of rows for this query.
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

