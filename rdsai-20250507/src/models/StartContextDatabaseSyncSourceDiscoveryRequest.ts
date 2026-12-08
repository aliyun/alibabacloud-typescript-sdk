// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartContextDatabaseSyncSourceDiscoveryRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token.
   * 
   * @example
   * sync-connection-20260923-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The discovery scope. A value of full discovers the entire data source, and the expansion depth is determined by the datasource config. A value of children discovers only the direct child nodes of the node specified by ParentKey, with a fixed depth of 1. Default value: full.
   * 
   * @example
   * children
   */
  discoveryScope?: string;
  /**
   * @remarks
   * The parent node identifier. This parameter is valid only when DiscoveryScope is set to children. The value is the NodeKey of the target node, and the format varies depending on the plug-in. For example, the format for Lark is feishu:folder:<token>. If this parameter is omitted or an empty string is passed, the root level is used. If this parameter is passed when DiscoveryScope is set to full, a 400 error (InvalidParameter) is returned.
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
      clientToken: 'ClientToken',
      discoveryScope: 'DiscoveryScope',
      parentKey: 'ParentKey',
      sourceId: 'SourceId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      discoveryScope: 'string',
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

