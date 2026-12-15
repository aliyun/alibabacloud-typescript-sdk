// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIdentityProviderDepartmentsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the department has child departments. A value of true indicates that child departments exist, and you can display an expand entry based on this value. A value of false indicates a leaf node. If this parameter is not returned, the value is unknown. To obtain the details of child departments, use the ID of the current node to make another query.
   * 
   * @example
   * true
   */
  hasChildren?: boolean;
  /**
   * @remarks
   * The unique identifier of the department returned by the identity provider. When querying the child departments of this node, use this value as parentDepartmentId.
   * 
   * @example
   * 10001
   */
  id?: string;
  /**
   * @remarks
   * The number of members in the department returned by the identity provider. This parameter is not returned when the value is unknown. Do not treat a missing value as 0.
   * 
   * @example
   * 12
   */
  memberCount?: number;
  /**
   * @remarks
   * The name of the department returned by the identity provider.
   * 
   * @example
   * R&D Department
   */
  name?: string;
  /**
   * @remarks
   * The ID of the parent department to which this department belongs. This value describes the parent-child relationship and is not used to expand the current node.
   * 
   * @example
   * 1
   */
  parentId?: string;
  static names(): { [key: string]: string } {
    return {
      hasChildren: 'hasChildren',
      id: 'id',
      memberCount: 'memberCount',
      name: 'name',
      parentId: 'parentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasChildren: 'boolean',
      id: 'string',
      memberCount: 'number',
      name: 'string',
      parentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIdentityProviderDepartmentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code of the API request. SUCCESS indicates that the request is successful, but does not indicate that the asynchronous synchronization task is completed.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code of the API request. This code does not indicate the execution result of an asynchronous task.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The direct child departments on the current page under the specified parent department. Query the child departments separately to obtain their details.
   * 
   * @example
   * [{"id":"10001","name":"R&D Department","parentId":"1","memberCount":12,"hasChildren":true}]
   */
  items?: ListIdentityProviderDepartmentsResponseBodyItems[];
  /**
   * @remarks
   * The page size used for the current query.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The response message of the API request.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The token for the next page. An empty value or the absence of this parameter indicates that no subsequent pages exist at the current level of the parent department, but does not indicate that the entire department tree has been returned.
   * 
   * @example
   * example-next-page-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request. Provide this value when troubleshooting issues.
   * 
   * @example
   * 01234567-89AB-CDEF-0123-456789ABCDEF
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API request is successful. To check whether an asynchronous task is completed, query the task status.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * This operation does not count the total number of departments. The actual value of totalCount in the response is JSON null. Example 1 for this field shows only the integer format. For pagination, use nextToken.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      httpStatusCode: 'httpStatusCode',
      items: 'items',
      maxResults: 'maxResults',
      message: 'message',
      nextToken: 'nextToken',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListIdentityProviderDepartmentsResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

