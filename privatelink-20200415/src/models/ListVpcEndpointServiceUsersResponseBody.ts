// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVpcEndpointServiceUsersResponseBodyUserARNs extends $dara.Model {
  /**
   * @remarks
   * The user whitelist entry in the ARN format.
   * 
   * @example
   * acs:ram:*::*
   */
  userARN?: string;
  static names(): { [key: string]: string } {
    return {
      userARN: 'UserARN',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userARN: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVpcEndpointServiceUsersResponseBodyUsers extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account ID in the service whitelist.
   * 
   * @example
   * 12345678
   */
  userId?: number;
  static names(): { [key: string]: string } {
    return {
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVpcEndpointServiceUsersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * - If **NextToken** is empty, no next query is required.
   * - If **NextToken** has a return value, the value indicates the token for the next query.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a4883
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0ED8D006-F706-4D23-88ED-E11ED28DCAC0
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 3
   */
  totalCount?: string;
  /**
   * @remarks
   * The list of service whitelist entries in the Alibaba Cloud account ARN format. This parameter is returned only when UserListType is set to UserARNs.
   */
  userARNs?: ListVpcEndpointServiceUsersResponseBodyUserARNs[];
  /**
   * @remarks
   * The type of the service whitelist. Valid values:
   * - Users: Returns only the Users list.
   * - UserARNs: Returns only the UserARNs list.
   * 
   * @example
   * Users
   */
  userListType?: string;
  /**
   * @remarks
   * The list of service whitelist entries in the Alibaba Cloud account UID format. This parameter is returned only when UserListType is set to Users or left empty.
   */
  users?: ListVpcEndpointServiceUsersResponseBodyUsers[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      userARNs: 'UserARNs',
      userListType: 'UserListType',
      users: 'Users',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'string',
      userARNs: { 'type': 'array', 'itemType': ListVpcEndpointServiceUsersResponseBodyUserARNs },
      userListType: 'string',
      users: { 'type': 'array', 'itemType': ListVpcEndpointServiceUsersResponseBodyUsers },
    };
  }

  validate() {
    if(Array.isArray(this.userARNs)) {
      $dara.Model.validateArray(this.userARNs);
    }
    if(Array.isArray(this.users)) {
      $dara.Model.validateArray(this.users);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

