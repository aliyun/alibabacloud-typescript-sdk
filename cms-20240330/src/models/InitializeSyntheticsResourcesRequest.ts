// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitializeSyntheticsResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the CloudMonitor 2.0 workspace where you want to initialize the synthetic monitoring resources.
   * 
   * @example
   * synthetics-demo-workspace
   */
  workspace?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud region where the destination workspace resides.
   * 
   * @example
   * cn-hangzhou
   */
  workspaceRegion?: string;
  static names(): { [key: string]: string } {
    return {
      workspace: 'workspace',
      workspaceRegion: 'workspaceRegion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      workspace: 'string',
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

