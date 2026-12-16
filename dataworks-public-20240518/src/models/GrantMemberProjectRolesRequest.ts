// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GrantMemberProjectRolesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the [DataWorks console](https://workbench.data.aliyun.com/console) and go to the Workspace Configuration page to obtain the workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 105149
   */
  projectId?: number;
  /**
   * @remarks
   * The codes of the new workspace roles to be granted. You can specify 1 to 10 role codes. You can obtain the codes from the `PagingInfo.ProjectRoles[].Code` parameter returned by the [ListProjectRoles](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListProjectRoles) operation.
   * 
   * This parameter is required.
   */
  roleCodes?: string[];
  /**
   * @remarks
   * The account ID of the existing workspace member to whom you want to grant the roles. You can obtain the ID from the `PagingInfo.ProjectMembers[].UserId` parameter returned by the [ListProjectMembers](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListProjectMembers) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 123422344899
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      projectId: 'ProjectId',
      roleCodes: 'RoleCodes',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      projectId: 'number',
      roleCodes: { 'type': 'array', 'itemType': 'string' },
      userId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roleCodes)) {
      $dara.Model.validateArray(this.roleCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

