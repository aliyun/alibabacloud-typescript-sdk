// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListContextDatabaseSyncSourceTreeNodesRequest extends $dara.Model {
  /**
   * @remarks
   * The read scope. If set to full, a flat array of all discovered nodes in the entire data source is returned without pagination. If set to children, only the direct child nodes of the node specified by ParentKey are returned, and the number of returned nodes is limited by PageSize. Default value: full.
   * 
   * @example
   * children
   */
  discoveryScope?: string;
  /**
   * @remarks
   * The maximum number of nodes to return. This parameter takes effect only when DiscoveryScope is set to children. Default value: 200. Minimum value: 1. Maximum value: 1000. If a value greater than 1000 is passed, it is truncated to 1000. This operation does not support cursors, and you cannot paginate to read the excess nodes.
   * 
   * @example
   * 200
   */
  pageSize?: number;
  /**
   * @remarks
   * The parent node identifier. This parameter takes effect only when DiscoveryScope is set to children. The value is the NodeKey of the target node, and the format varies based on the plugin. For example, the format for Lark is feishu:folder:<token>. If this parameter is omitted or an empty string is passed, the root level is queried. This parameter is ignored when DiscoveryScope is set to full.
   * 
   * @example
   * feishu:folder:abc
   */
  parentKey?: string;
  /**
   * @remarks
   * The data source ID, which is a system-generated UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  sourceId?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-as1llqmkol****
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      discoveryScope: 'DiscoveryScope',
      pageSize: 'PageSize',
      parentKey: 'ParentKey',
      sourceId: 'SourceId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      discoveryScope: 'string',
      pageSize: 'number',
      parentKey: 'string',
      sourceId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

