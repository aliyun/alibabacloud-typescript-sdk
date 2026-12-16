// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateProjectRoleRequestModulePermissions extends $dara.Model {
  /**
   * @remarks
   * The DataWorks module IDs are as follows:
   * - 2: HoloStudio
   * - 3: StreamStudio
   * - 4: Deployment
   * - 6: Data Security Guard
   * - 7: Data Map
   * - 8: DataService Studio
   * - 9: Data Integration
   * - 10: Data Modeling (DataBlau DDM)
   * - 11: DataStudio
   * - 12: Data Quality
   * - 13: Data Governance Center
   * - 14: Operation Center
   * - 15: Resource Optimization
   * - 16: Migration Assistant
   * - 17: Data Analytics
   * - 18: Approval Center
   * - 19: Security Center
   * - 20: Intelligent Data Modeling
   * 
   * @example
   * 2
   */
  moduleId?: number;
  /**
   * @remarks
   * The permission type. Valid values:
   * - Write: Edit.
   * - Read: Read-only.
   * - NotSet: Not controlled.
   * 
   * @example
   * Write
   */
  permissionType?: string;
  static names(): { [key: string]: string } {
    return {
      moduleId: 'ModuleId',
      permissionType: 'PermissionType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      moduleId: 'number',
      permissionType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateProjectRoleRequest extends $dara.Model {
  /**
   * @remarks
   * Reserved field.
   * 
   * @example
   * 0000-ABCD-EFG****
   */
  clientToken?: string;
  /**
   * @remarks
   * The identifier of the custom role in the target workspace. You can call the [ListProjectRoles](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListProjectRoles) operation and obtain the value from `PagingInfo.ProjectRoles[].Code`.
   * 
   * This parameter is required.
   * 
   * @example
   * base_role_xx
   */
  code?: string;
  /**
   * @remarks
   * The list of DataWorks module permissions to update. For each item, specify the module identifier `ModuleId` and the permission type `PermissionType`.
   * 
   * This parameter is required.
   */
  modulePermissions?: UpdateProjectRoleRequestModulePermissions[];
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the [DataWorks console](https://dataworks.console.aliyun.com/workspace/list) and go to the workspace management page to obtain the ID.
   * 
   * This parameter specifies the DataWorks workspace used for this API call.
   * 
   * This parameter is required.
   * 
   * @example
   * 234
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      code: 'Code',
      modulePermissions: 'ModulePermissions',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      code: 'string',
      modulePermissions: { 'type': 'array', 'itemType': UpdateProjectRoleRequestModulePermissions },
      projectId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.modulePermissions)) {
      $dara.Model.validateArray(this.modulePermissions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

