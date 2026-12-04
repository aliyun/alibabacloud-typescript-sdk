// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAclAuthInfoResponseBodyDataResult extends $dara.Model {
  /**
   * @remarks
   * The operation to be checked. Valid values: SELECT and DESCRIBE.
   * 
   * @example
   * SELECT
   */
  actionType?: string;
  /**
   * @remarks
   * Indicates whether the caller has the permissions for the specified operation. A value of true indicates that the caller is authorized. A value of false indicates that the caller is not authorized.
   * 
   * @example
   * true
   */
  isGranted?: boolean;
  /**
   * @remarks
   * The name of the checked object.
   * 
   * @example
   * sales_daily
   */
  objectName?: string;
  /**
   * @remarks
   * The object type to be checked. Valid values: TABLE, FUNCTION, and RESOURCE.
   * 
   * @example
   * TABLE
   */
  objectType?: string;
  static names(): { [key: string]: string } {
    return {
      actionType: 'actionType',
      isGranted: 'isGranted',
      objectName: 'objectName',
      objectType: 'objectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionType: 'string',
      isGranted: 'boolean',
      objectName: 'string',
      objectType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAclAuthInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The page number of the results, which is fixed to 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of objects returned for this permission check.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of permission check results for the specified objects.
   */
  result?: GetAclAuthInfoResponseBodyDataResult[];
  /**
   * @remarks
   * The total number of results returned for this permission check.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      result: 'result',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      result: { 'type': 'array', 'itemType': GetAclAuthInfoResponseBodyDataResult },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAclAuthInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The object permission check results and the total number of results.
   */
  data?: GetAclAuthInfoResponseBodyData;
  /**
   * @remarks
   * The request ID, which can be used to locate server-side call logs.
   * 
   * @example
   * EFAB5AA9-394A-5B28-81FB-A32F03C4DD13
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetAclAuthInfoResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

