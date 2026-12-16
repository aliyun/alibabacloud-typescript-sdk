// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateServerIdeInstanceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The credential injection configuration of the instance. After this feature is enabled, you can use the default Resource Access Management (RAM) role chain or specify a custom RAM role.
   */
  credentialConfigShrink?: string;
  /**
   * @remarks
   * The number of compute units (CUs) used by the instance.
   * 
   * @example
   * 10
   */
  cu?: number;
  /**
   * @remarks
   * The datasets mounted to the instance.
   */
  datasetsShrink?: string;
  /**
   * @remarks
   * The image ID. You can call the ListServerIdeImages operation to obtain the image ID.
   * 
   * @example
   * System_serveride_notebook_20240822
   */
  imageId?: string;
  /**
   * @remarks
   * The image URL. Specify this parameter when you use an image other than an official DataWorks image.
   * 
   * @example
   * registry.cn-hangzhou.aliyuncs.com/example/serveride:latest
   */
  imageUrl?: string;
  /**
   * @remarks
   * The name of the personal development environment instance.
   * 
   * This parameter is required.
   * 
   * @example
   * notebook_dev
   */
  instanceName?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the instance owner. If omitted, the default is the account ID of the current caller.
   * 
   * @example
   * 20933221576142****
   */
  owner?: string;
  /**
   * @remarks
   * The DataWorks workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The DataWorks resource group identifier. Supports the numeric ID of the resource group or the full identifier in the Serverless_res_group_{tenantId}_{resgId} format.
   * 
   * This parameter is required.
   * 
   * @example
   * Serverless_res_group_123456789012345_9876543210****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The configuration for user commands to run when the instance starts.
   */
  userCommandShrink?: string;
  /**
   * @remarks
   * The virtual private cloud (VPC) configuration used by the instance.
   */
  userVpcShrink?: string;
  static names(): { [key: string]: string } {
    return {
      credentialConfigShrink: 'CredentialConfig',
      cu: 'Cu',
      datasetsShrink: 'Datasets',
      imageId: 'ImageId',
      imageUrl: 'ImageUrl',
      instanceName: 'InstanceName',
      owner: 'Owner',
      projectId: 'ProjectId',
      resourceGroupId: 'ResourceGroupId',
      userCommandShrink: 'UserCommand',
      userVpcShrink: 'UserVpc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialConfigShrink: 'string',
      cu: 'number',
      datasetsShrink: 'string',
      imageId: 'string',
      imageUrl: 'string',
      instanceName: 'string',
      owner: 'string',
      projectId: 'number',
      resourceGroupId: 'string',
      userCommandShrink: 'string',
      userVpcShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

