// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProjectMembersResponseBodyPageResultProjectMemberList extends $dara.Model {
  /**
   * @remarks
   * The creation timestamp.
   * 
   * @example
   * 1702692675000
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The update timestamp.
   * 
   * @example
   * 1721720955000
   */
  gmtModified?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * 12356
   */
  id?: number;
  /**
   * @remarks
   * The ID of the last editor.
   * 
   * @example
   * 101111
   */
  lastModifier?: string;
  /**
   * @remarks
   * The username of the last editor.
   * 
   * @example
   * Test user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The list of role codes for the member. This list includes the codes of all system roles and custom project roles, which correspond to the RoleList[].RoleKey values returned by ListProjectRoles. You can use these role codes as the RoleCodeList input parameter for AddProjectMember or UpdateProjectMember. If the member has only custom roles, RoleIdList is an empty list. In this case, read this field to obtain the complete role information.
   */
  roleCodeList?: string[];
  /**
   * @remarks
   * The list of numeric IDs for system roles. This list returns only system roles that can be converted to numeric IDs and is used for backward compatibility. Custom roles are not mapped to numeric IDs. If the member has only custom roles, an empty list is returned. Read RoleCodeList to obtain the complete codes of system roles and custom roles.
   */
  roleIdList?: number[];
  /**
   * @remarks
   * The user ID of the member.
   * 
   * @example
   * 101111
   */
  userId?: string;
  /**
   * @remarks
   * The username of the member.
   * 
   * @example
   * Test user
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      roleCodeList: 'RoleCodeList',
      roleIdList: 'RoleIdList',
      userId: 'UserId',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      roleCodeList: { 'type': 'array', 'itemType': 'string' },
      roleIdList: { 'type': 'array', 'itemType': 'number' },
      userId: 'string',
      userName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roleCodeList)) {
      $dara.Model.validateArray(this.roleCodeList);
    }
    if(Array.isArray(this.roleIdList)) {
      $dara.Model.validateArray(this.roleIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProjectMembersResponseBodyPageResult extends $dara.Model {
  /**
   * @remarks
   * The list of project members.
   */
  projectMemberList?: ListProjectMembersResponseBodyPageResultProjectMemberList[];
  /**
   * @remarks
   * The total number of project members.
   * 
   * @example
   * 101
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      projectMemberList: 'ProjectMemberList',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      projectMemberList: { 'type': 'array', 'itemType': ListProjectMembersResponseBodyPageResultProjectMemberList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.projectMemberList)) {
      $dara.Model.validateArray(this.projectMemberList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProjectMembersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code returned by the backend.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The paging query result.
   */
  pageResult?: ListProjectMembersResponseBodyPageResult;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      pageResult: 'PageResult',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      pageResult: ListProjectMembersResponseBodyPageResult,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.pageResult && typeof (this.pageResult as any).validate === 'function') {
      (this.pageResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

