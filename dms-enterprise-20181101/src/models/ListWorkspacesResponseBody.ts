// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspacesResponseBodyDataBaseWorkspaces extends $dara.Model {
  alreadyJoined?: boolean;
  creatorId?: number;
  creatorNickName?: string;
  creatorUid?: string;
  description?: string;
  gmtCreate?: string;
  gmtModified?: string;
  name?: string;
  ownerId?: number;
  ownerNickName?: string;
  ownerUid?: string;
  region?: string;
  serviceAccountId?: number;
  serviceAccountNickName?: string;
  serviceAccountUid?: string;
  tenantId?: number;
  vpcId?: string;
  workspaceId?: number;
  workspaceName?: string;
  static names(): { [key: string]: string } {
    return {
      alreadyJoined: 'AlreadyJoined',
      creatorId: 'CreatorId',
      creatorNickName: 'CreatorNickName',
      creatorUid: 'CreatorUid',
      description: 'Description',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      name: 'Name',
      ownerId: 'OwnerId',
      ownerNickName: 'OwnerNickName',
      ownerUid: 'OwnerUid',
      region: 'Region',
      serviceAccountId: 'ServiceAccountId',
      serviceAccountNickName: 'ServiceAccountNickName',
      serviceAccountUid: 'ServiceAccountUid',
      tenantId: 'TenantId',
      vpcId: 'VpcId',
      workspaceId: 'WorkspaceId',
      workspaceName: 'WorkspaceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alreadyJoined: 'boolean',
      creatorId: 'number',
      creatorNickName: 'string',
      creatorUid: 'string',
      description: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      name: 'string',
      ownerId: 'number',
      ownerNickName: 'string',
      ownerUid: 'string',
      region: 'string',
      serviceAccountId: 'number',
      serviceAccountNickName: 'string',
      serviceAccountUid: 'string',
      tenantId: 'number',
      vpcId: 'string',
      workspaceId: 'number',
      workspaceName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspacesResponseBodyData extends $dara.Model {
  baseWorkspaces?: ListWorkspacesResponseBodyDataBaseWorkspaces[];
  static names(): { [key: string]: string } {
    return {
      baseWorkspaces: 'BaseWorkspaces',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baseWorkspaces: { 'type': 'array', 'itemType': ListWorkspacesResponseBodyDataBaseWorkspaces },
    };
  }

  validate() {
    if(Array.isArray(this.baseWorkspaces)) {
      $dara.Model.validateArray(this.baseWorkspaces);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspacesResponseBody extends $dara.Model {
  data?: ListWorkspacesResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UserNotExist
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The total number of workspaces that meet the conditions. This parameter is the same as TotalCount.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The NextToken parameter is not used at this time.
   * 
   * @example
   * token-xxx
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EE214ECD-4330-503A-82F0-FFB03975****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of workspaces that meet the conditions.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListWorkspacesResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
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

