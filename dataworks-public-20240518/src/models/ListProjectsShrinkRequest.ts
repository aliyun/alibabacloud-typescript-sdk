// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProjectsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Alibaba Cloud resource group to which the workspace belongs. You can log on to the [Resource Management console](https://resourcemanager.console.aliyun.com/resource-groups) and go to the Resource Groups page to obtain the ID. You can use this parameter to query the details of workspaces that belong to the specified resource group.
   * 
   * @example
   * rg-acfmzbn****
   */
  aliyunResourceGroupId?: string;
  /**
   * @remarks
   * The list of tags. You can use this parameter to query the details of workspaces that have any of the specified tag key-value pairs.
   */
  aliyunResourceTagsShrink?: string;
  /**
   * @remarks
   * Specifies whether to query only standard mode workspaces. If you set this parameter to `true`, only workspaces with an independent development environment enabled are returned. If you set this parameter to `false` or leave it empty, workspaces in both modes are returned.
   * 
   * @example
   * true
   */
  devEnvironmentEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether the development role is disabled. Valid values:
   * 
   * - false: The development role is enabled. This is the default value.
   * - true: The development role is disabled.
   * 
   * You can use this parameter to query the details of workspaces based on whether the development role is enabled or disabled.
   * 
   * @example
   * false
   */
  devRoleDisabled?: boolean;
  /**
   * @remarks
   * The IDs of the DataWorks workspaces. You can use this parameter to query the details of specific workspaces by their IDs.
   */
  idsShrink?: string;
  /**
   * @remarks
   * The names of the DataWorks workspaces. You can use this parameter to query the details of specific workspaces by their names.
   */
  namesShrink?: string;
  /**
   * @remarks
   * The page number of the requested data.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to query only workspaces with PAI node scheduling enabled. If you set this parameter to `true`, only workspaces with this feature enabled are returned. If you set this parameter to `false` or leave it empty, a conditional query is performed based on other conditions.
   * 
   * @example
   * true
   */
  paiTaskEnabled?: boolean;
  /**
   * @remarks
   * The workspace status. Valid values:
   * 
   * - Available: The workspace runs normally.
   * - Initializing: The workspace is being initialized.
   * - InitFailed: The workspace fails to be initialized.
   * - Forbidden: The workspace is manually disabled.
   * - Deleting: The workspace is being deleted.
   * - DeleteFailed: The workspace fails to be deleted.
   * - Frozen: The workspace is frozen due to an overdue payment.
   * - Updating: The workspace is being updated.
   * - UpdateFailed: The workspace fails to be updated.
   * 
   * You can use this parameter to query the details of workspaces that are in the specified status.
   * 
   * @example
   * Available
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      aliyunResourceGroupId: 'AliyunResourceGroupId',
      aliyunResourceTagsShrink: 'AliyunResourceTags',
      devEnvironmentEnabled: 'DevEnvironmentEnabled',
      devRoleDisabled: 'DevRoleDisabled',
      idsShrink: 'Ids',
      namesShrink: 'Names',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      paiTaskEnabled: 'PaiTaskEnabled',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyunResourceGroupId: 'string',
      aliyunResourceTagsShrink: 'string',
      devEnvironmentEnabled: 'boolean',
      devRoleDisabled: 'boolean',
      idsShrink: 'string',
      namesShrink: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      paiTaskEnabled: 'boolean',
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

