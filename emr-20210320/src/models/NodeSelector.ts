// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NodeSelector extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and replaced by the NodeGroupIds parameter.
   * 
   * @example
   * ng-869471354ecd****
   * 
   * @deprecated
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The array of node group IDs.
   */
  nodeGroupIds?: string[];
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and replaced by NodeGroupNames.
   * 
   * @example
   * master-1
   * 
   * @deprecated
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The array of node group names.
   */
  nodeGroupNames?: string[];
  /**
   * @remarks
   * The node group types. This parameter takes effect when NodeSelectType is set to NODE_GROUP and the NodeGroupId parameter is empty. Valid values of N: 0 to 10.
   * 
   * @example
   * ["CORE","TASK"]
   */
  nodeGroupTypes?: string[];
  /**
   * @remarks
   * The list of node names. This parameter takes effect when NodeSelectType is set to NODE.
   * 
   * @example
   * ["core1-1"]
   */
  nodeNames?: string[];
  /**
   * @remarks
   * The node selection type. Valid values:
   * - CLUSTER: cluster
   * - NODE_GROUP: node group
   * - NODE: node
   * 
   * This parameter is required.
   * 
   * @example
   * CLUSTER
   */
  nodeSelectType?: string;
  static names(): { [key: string]: string } {
    return {
      nodeGroupId: 'NodeGroupId',
      nodeGroupIds: 'NodeGroupIds',
      nodeGroupName: 'NodeGroupName',
      nodeGroupNames: 'NodeGroupNames',
      nodeGroupTypes: 'NodeGroupTypes',
      nodeNames: 'NodeNames',
      nodeSelectType: 'NodeSelectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeGroupId: 'string',
      nodeGroupIds: { 'type': 'array', 'itemType': 'string' },
      nodeGroupName: 'string',
      nodeGroupNames: { 'type': 'array', 'itemType': 'string' },
      nodeGroupTypes: { 'type': 'array', 'itemType': 'string' },
      nodeNames: { 'type': 'array', 'itemType': 'string' },
      nodeSelectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.nodeGroupIds)) {
      $dara.Model.validateArray(this.nodeGroupIds);
    }
    if(Array.isArray(this.nodeGroupNames)) {
      $dara.Model.validateArray(this.nodeGroupNames);
    }
    if(Array.isArray(this.nodeGroupTypes)) {
      $dara.Model.validateArray(this.nodeGroupTypes);
    }
    if(Array.isArray(this.nodeNames)) {
      $dara.Model.validateArray(this.nodeNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

