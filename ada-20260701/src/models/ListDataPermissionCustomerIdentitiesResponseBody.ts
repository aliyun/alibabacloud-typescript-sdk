// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataPermissionCustomerIdentitiesResponseBodyItemsUserSourceBindings extends $dara.Model {
  /**
   * @remarks
   * The business system user ID bound to the member under this business identity system.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * The incrementing revision number of this identity mapping record.
   * 
   * @example
   * 3
   */
  revision?: number;
  /**
   * @remarks
   * The unique identifier of the business identity system.
   * 
   * @example
   * dpus_01j8example001
   */
  userSourceId?: string;
  /**
   * @remarks
   * The display name of the business identity system.
   * 
   * @example
   * Retail ERP Account System
   */
  userSourceName?: string;
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      revision: 'Revision',
      userSourceId: 'UserSourceId',
      userSourceName: 'UserSourceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      revision: 'number',
      userSourceId: 'string',
      userSourceName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataPermissionCustomerIdentitiesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The number of controlled tables that the member has been authorized to access in the current database.
   * 
   * @example
   * 5
   */
  authorizedTableCount?: number;
  /**
   * @remarks
   * The business system user ID bound to the member under the currently selected business identity system. An empty string is returned if it is not bound.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * The list of names of the departments to which the member belongs.
   * 
   * @example
   * ["华东销售部","零售运营组"]
   */
  departmentNames?: string[];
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
   * The corporate email associated with the member. An empty string is returned if it is not configured.
   * 
   * @example
   * zhangsan@example.com
   */
  email?: string;
  /**
   * @remarks
   * The corporate employee ID associated with the member. An empty string is returned if it is not configured.
   * 
   * @example
   * 084102
   */
  employeeId?: string;
  /**
   * @remarks
   * The name of the execution account corresponding to the member in the current database. An empty string is returned if it is not configured.
   * 
   * @example
   * ada_u_01j8example001
   */
  engineUser?: string;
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
   * The principal type of the member. Valid values: User and RamRole.
   * 
   * @example
   * User
   */
  principalType?: string;
  /**
   * @remarks
   * The revision number of the mapping record of the member under the current business identity system. The value is 0 if it is not bound.
   * 
   * @example
   * 3
   */
  revision?: number;
  /**
   * @remarks
   * The list of binding details of the member under all business identity systems in the current database.
   * 
   * @example
   * [{"UserSourceId":"dpus_01j8example001","UserSourceName":"零售 ERP 账号体系","CustomerUserId":"emp_001","Revision":3}]
   */
  userSourceBindings?: ListDataPermissionCustomerIdentitiesResponseBodyItemsUserSourceBindings[];
  /**
   * @remarks
   * The ID of the business identity system corresponding to the current query.
   * 
   * @example
   * dpus_01j8example001
   */
  userSourceId?: string;
  static names(): { [key: string]: string } {
    return {
      authorizedTableCount: 'AuthorizedTableCount',
      customerUserId: 'CustomerUserId',
      departmentNames: 'DepartmentNames',
      displayName: 'DisplayName',
      email: 'Email',
      employeeId: 'EmployeeId',
      engineUser: 'EngineUser',
      principalId: 'PrincipalId',
      principalType: 'PrincipalType',
      revision: 'Revision',
      userSourceBindings: 'UserSourceBindings',
      userSourceId: 'UserSourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizedTableCount: 'number',
      customerUserId: 'string',
      departmentNames: { 'type': 'array', 'itemType': 'string' },
      displayName: 'string',
      email: 'string',
      employeeId: 'string',
      engineUser: 'string',
      principalId: 'string',
      principalType: 'string',
      revision: 'number',
      userSourceBindings: { 'type': 'array', 'itemType': ListDataPermissionCustomerIdentitiesResponseBodyItemsUserSourceBindings },
      userSourceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.departmentNames)) {
      $dara.Model.validateArray(this.departmentNames);
    }
    if(Array.isArray(this.userSourceBindings)) {
      $dara.Model.validateArray(this.userSourceBindings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataPermissionCustomerIdentitiesResponseBodySummary extends $dara.Model {
  /**
   * @remarks
   * The number of members bound to a business system user ID under the current filter scope.
   * 
   * @example
   * 98
   */
  mappedCount?: number;
  /**
   * @remarks
   * The total number of members under the current filter scope.
   * 
   * @example
   * 120
   */
  totalCount?: number;
  /**
   * @remarks
   * The number of members not bound to a business system user ID under the current filter scope.
   * 
   * @example
   * 22
   */
  unmappedCount?: number;
  static names(): { [key: string]: string } {
    return {
      mappedCount: 'MappedCount',
      totalCount: 'TotalCount',
      unmappedCount: 'UnmappedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappedCount: 'number',
      totalCount: 'number',
      unmappedCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataPermissionCustomerIdentitiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The array of member identity mappings and the number of authorized tables.
   * 
   * @example
   * [{"PrincipalType":"User","PrincipalId":"ada-1000000000000001","DisplayName":"张三","EmployeeId":"084102","Email":"zhangsan@example.com","DepartmentNames":["华东销售部"],"EngineUser":"ada_u_01j8example001","UserSourceId":"dpus_01j8example001","CustomerUserId":"emp_001","UserSourceBindings":[{"UserSourceId":"dpus_01j8example001","UserSourceName":"零售 ERP 账号体系","CustomerUserId":"emp_001","Revision":3}],"AuthorizedTableCount":5,"Revision":3}]
   */
  items?: ListDataPermissionCustomerIdentitiesResponseBodyItems[];
  /**
   * @remarks
   * The actual number of entries per paging used for this paged query.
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
   * The unique identifier of the request, used to correlate client requests with server logs.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * Includes TotalCount, MappedCount, and UnmappedCount.
   * 
   * @example
   * {"TotalCount":120,"MappedCount":98,"UnmappedCount":22}
   */
  summary?: ListDataPermissionCustomerIdentitiesResponseBodySummary;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListDataPermissionCustomerIdentitiesResponseBodyItems },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      summary: ListDataPermissionCustomerIdentitiesResponseBodySummary,
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    if(this.summary && typeof (this.summary as any).validate === 'function') {
      (this.summary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

