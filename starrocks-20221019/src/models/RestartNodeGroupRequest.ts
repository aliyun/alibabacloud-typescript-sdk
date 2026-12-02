// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestartNodeGroupRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to restart in fast restart mode. Default value: false. Valid values:
   * - true: Restarts compute nodes in fast restart mode. The compute nodes are restarted in multiple batches. Nodes within a batch are restarted in parallel, and batches execute serially.
   * - false: Restarts compute nodes in rolling restart mode.
   * 
   * @example
   * true
   */
  fastMode?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-b25e21e24388****
   */
  instanceId?: string;
  /**
   * @remarks
   * The node group ID.
   * 
   * @example
   * ng-3d5ce6454354****
   */
  nodeGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      fastMode: 'FastMode',
      instanceId: 'InstanceId',
      nodeGroupId: 'NodeGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fastMode: 'boolean',
      instanceId: 'string',
      nodeGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

