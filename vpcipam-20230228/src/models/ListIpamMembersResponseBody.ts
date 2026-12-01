// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIpamMembersResponseBodyMemberInfos extends $dara.Model {
  /**
   * @remarks
   * The time when the member was added. The time is in the ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2025-07-11T07:18:07Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The ID of the member.
   * 
   * - **Folder ID**: the ID of the folder.
   * 
   * - **Account UID**: the UID of member accounts in the resource directory.
   * 
   * @example
   * fd-ccccncASqa
   */
  memberId?: string;
  /**
   * @remarks
   * The type of the member. Valid values:
   * 
   * - **Folder**: folder.
   * 
   * - **Account**: member accounts in the resource directory.
   * 
   * @example
   * Folder
   */
  memberType?: string;
  /**
   * @remarks
   * The status of the member managed by the IPAM trusted service. Valid values:
   * 
   * - **Created**: The member is managed.
   * - **Deleted**: The member is removed.
   * 
   * @example
   * Created
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      memberId: 'MemberId',
      memberType: 'MemberType',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      memberId: 'string',
      memberType: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIpamMembersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned in the paginated query.
   * 
   * @example
   * 6
   */
  count?: number;
  /**
   * @remarks
   * The maximum number of entries to return for a paginated query. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The information about the members managed by the IPAM trusted service.
   */
  memberInfos?: ListIpamMembersResponseBodyMemberInfos[];
  /**
   * @remarks
   * The token for the next query. Valid values:
   * - If **NextToken** is empty, no subsequent query is available.
   * - If **NextToken** returns a value, the value is the token used to start the next query.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXGKPd****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * B90776C8-F703-51D5-893A-AD1CA699D535
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries queried.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      maxResults: 'MaxResults',
      memberInfos: 'MemberInfos',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      maxResults: 'number',
      memberInfos: { 'type': 'array', 'itemType': ListIpamMembersResponseBodyMemberInfos },
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.memberInfos)) {
      $dara.Model.validateArray(this.memberInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

