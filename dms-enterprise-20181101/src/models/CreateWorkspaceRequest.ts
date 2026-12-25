// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request and prevents duplicate requests.
   * 
   * @example
   * token-xxx
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * Test
   */
  description?: string;
  /**
   * @remarks
   * The ID of the VPC.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-xxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * workspace_xxx
   */
  workspaceName?: string;
  /**
   * @remarks
   * region, cn-hangzhou
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  workspaceRegion?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      description: 'Description',
      vpcId: 'VpcId',
      workspaceName: 'WorkspaceName',
      workspaceRegion: 'WorkspaceRegion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      vpcId: 'string',
      workspaceName: 'string',
      workspaceRegion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

