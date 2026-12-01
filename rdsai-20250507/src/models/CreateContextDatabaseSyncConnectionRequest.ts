// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateContextDatabaseSyncConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The authorization method. Valid values: app, pasted-url, static-secret, and none.
   * 
   * This parameter is required.
   * 
   * @example
   * app
   */
  authKind?: string;
  /**
   * @remarks
   * The idempotence token.
   * 
   * @example
   * sync-connection-20260923-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The display name.
   * 
   * This parameter is required.
   * 
   * @example
   * R&D Team DingTalk Data Source
   */
  displayName?: string;
  /**
   * @remarks
   * The connection-level additional outbound whitelist used to allow other HTTPS origins required for the plugin to access the instance. Elements must be HTTPS origins without paths, query parameters, or fragments, with a maximum of 20 entries. The host must resolve to a public IP address. Passing an empty array indicates no additions. This parameter can only be submitted when the plugin returns UserEgressAllowlist=true.
   */
  egressAllowlist?: string[];
  /**
   * @remarks
   * The plugin ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dingtalk
   */
  pluginId?: string;
  /**
   * @remarks
   * The base URL of the private deployment instance, which can include a subpath such as https://kb.example.com/wiki. This parameter is required when the plugin returns UserSourceDomain=true. Only HTTPS absolute addresses are supported. The host must be a publicly accessible domain name, not an IP address or a wildcard. The URL cannot contain user information, query parameters, or fragments. This parameter cannot be modified after creation.
   * 
   * @example
   * https://kb.example.com/wiki
   */
  sourceDomain?: string;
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
      authKind: 'AuthKind',
      clientToken: 'ClientToken',
      displayName: 'DisplayName',
      egressAllowlist: 'EgressAllowlist',
      pluginId: 'PluginId',
      sourceDomain: 'SourceDomain',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authKind: 'string',
      clientToken: 'string',
      displayName: 'string',
      egressAllowlist: { 'type': 'array', 'itemType': 'string' },
      pluginId: 'string',
      sourceDomain: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.egressAllowlist)) {
      $dara.Model.validateArray(this.egressAllowlist);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

