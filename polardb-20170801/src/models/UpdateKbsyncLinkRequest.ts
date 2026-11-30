// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKBSyncLinkRequest extends $dara.Model {
  /**
   * @remarks
   * The MCP server endpoint for DingTalk AI Tables. An empty string indicates deletion.
   * 
   * @example
   * https://mcp-gw.dingtalk.com/server/example
   */
  aiTableMcpEndpoint?: string;
  /**
   * @remarks
   * The validity period of the successful group member snapshot for fallback reuse, in seconds. This parameter is applicable to DINGTALK and FEISHU synchronization links. If this field is explicitly configured, it takes precedence. If it is not configured, Feishu uses FeishuChatMemberStaleTtlSeconds. A value of -1 indicates that the snapshot never expires. A value of 0 indicates that snapshot fallback reuse is disabled. A positive integer indicates the maximum age of successful snapshots in the same workspace, enterprise, and group allowed for reuse. If this parameter is omitted, the original value is retained. Explicitly specifying -1 restores the default behavior.
   * 
   * @example
   * -1
   */
  chatMemberStaleTtlSeconds?: number;
  /**
   * @remarks
   * The client identifier.
   * 
   * @example
   * cli_xxxxxxbe8
   */
  clientId?: string;
  /**
   * @remarks
   * The client secret information.
   * 
   * @example
   * example-client-secret
   */
  clientSecret?: string;
  /**
   * @remarks
   * The validity period of the successful Feishu group member snapshot for fallback reuse, in seconds. This parameter can only be explicitly set for FEISHU synchronization links. A value of -1 indicates that the snapshot never expires. A value of 0 indicates that snapshot fallback reuse is disabled. A positive integer indicates the maximum age of the snapshot allowed for reuse. If this parameter is omitted, the original value is retained. Explicitly specifying -1 restores the default behavior.
   * 
   * @example
   * -1
   */
  feishuChatMemberStaleTtlSeconds?: number;
  /**
   * @remarks
   * The unique identifier of the knowledge base.
   * 
   * This parameter is required.
   * 
   * @example
   * pkb-xxxxx
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The ID of the synchronization link.
   * 
   * This parameter is required.
   * 
   * @example
   * pkbl-xxxxx
   */
  linkId?: string;
  /**
   * @remarks
   * The MCP server endpoint for DingTalk Docs.
   * 
   * @example
   * https://mcp-gw.dingtalk.com/server/1a2b3cxxxxxx789?key=d5e6fxxxxxx876
   */
  mcpEndpoint?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Applicable only to DingTalk sources (DINGTALK). Must be set together with SelectionRules. Valid values: ALL (synchronizes files in the source directory that are not excluded by excludes; includes must be an empty array), and SELECTED (synchronizes only files that match includes and are not excluded by excludes; if includes is empty, no files are selected). If this parameter is omitted, the original configuration is retained. If both parameters are provided, the original rules are replaced. This parameter cannot be modified together with SyncEnabled. The new configuration takes effect from the next synchronization task.
   * 
   * @example
   * SELECTED
   */
  selectionMode?: string;
  /**
   * @remarks
   * The file path filtering rules in JSON format. It only contains two required string arrays: includes and excludes. Paths are relative to SourceDir, and exclusion rules take precedence. GLOB is supported: * and ? do not cross directories, and ** matches zero or more directory levels when it occupies a path segment alone. The two arrays can contain a maximum of 256 entries in total. Each entry must be 1 to 512 characters in length. The maximum size of the JSON text is 65,536 UTF-8 bytes. After a file is removed from the synchronization scope, the corresponding document imported by this synchronization link is cleaned up, which does not affect the source file or documents in other synchronization links.
   */
  selectionRules?: string;
  /**
   * @remarks
   * The MCP server endpoint for DingTalk Sheets.
   * 
   * @example
   * https://mcp-gw.dingtalk.com/server/1a2b3cxxxxxx567?key=d5e6fxxxxxx543
   */
  sheetMcpEndpoint?: string;
  /**
   * @remarks
   * Supported only for DINGTALK_MINUTES. If this field is omitted, the original configuration is retained. If specified, it completely replaces the original scope JSON. Unspecified optional sub-fields are processed with default values. This field cannot be specified together with SyncEnabled. The scope parameter is required. Valid values: SPECIFIC (selects DingTalk Minutes by taskUuids; taskUuids must be a non-empty array of strings), TAG (selects DingTalk Minutes by tagIds; tagIds must be a non-empty array of strings; results from multiple tags are unioned and deduplicated), and ACCESSIBLE (synchronizes DingTalk Minutes created by the MCP-authorized identity and shared DingTalk Minutes; historyStartTime is required and serves as the lower limit for filtering by creation time; use ISO 8601 format with a time zone, such as 2026-01-01T00:00:00+08:00 or 2026-01-01T00:00:00Z). The selection fields for the three scope values cannot be mixed. The contentMode parameter is optional. Valid values: SUMMARY (default, summary only), TRANSCRIPT (transcript only), and SUMMARY_AND_TRANSCRIPT (summary and transcript merged into a single Markdown file). Each DingTalk Minute corresponds to one file within each link. Subsequent synchronization tasks re-read the content to detect changes. Narrowing the scope or removing tags does not automatically delete synchronized copies.
   * 
   * @example
   * {"scope":"ACCESSIBLE","historyStartTime":"2026-01-01T00:00:00+08:00","contentMode":"TRANSCRIPT"}
   */
  sourceConfig?: string;
  /**
   * @remarks
   * Specifies whether to clean up copies in the current link following confirmed deletions at the source. If this parameter is omitted, the original configuration is retained. DINGTALK_MINUTES does not currently support this capability. Do not specify this parameter or set it to false. Removing DingTalk Minutes from tags or scopes does not automatically delete synchronized copies. For other sources, this parameter takes effect based on their supported capabilities. Subsequent synchronization tasks use the new value after the configuration is propagated.
   * 
   * @example
   * false
   */
  sourceDeleteSyncEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic synchronization. This parameter can only be modified individually and cannot be changed together with other configurations.
   * 
   * @example
   * false
   */
  syncEnabled?: boolean;
  /**
   * @remarks
   * The automatic synchronization interval, in minutes.
   * 
   * @example
   * 20
   */
  syncIntervalMinutes?: number;
  /**
   * @remarks
   * The new Feishu user access token.
   * 
   * @example
   * example-user-access-token
   */
  userAccessToken?: string;
  /**
   * @remarks
   * The ID of the DingTalk operation user.
   * 
   * @example
   * 123***56
   */
  userId?: string;
  /**
   * @remarks
   * The new Feishu user refresh token. It must be passed together with UserAccessToken. Two empty strings indicate deletion.
   * 
   * @example
   * example-user-refresh-token
   */
  userRefreshToken?: string;
  static names(): { [key: string]: string } {
    return {
      aiTableMcpEndpoint: 'AiTableMcpEndpoint',
      chatMemberStaleTtlSeconds: 'ChatMemberStaleTtlSeconds',
      clientId: 'ClientId',
      clientSecret: 'ClientSecret',
      feishuChatMemberStaleTtlSeconds: 'FeishuChatMemberStaleTtlSeconds',
      knowledgeBaseId: 'KnowledgeBaseId',
      linkId: 'LinkId',
      mcpEndpoint: 'McpEndpoint',
      regionId: 'RegionId',
      selectionMode: 'SelectionMode',
      selectionRules: 'SelectionRules',
      sheetMcpEndpoint: 'SheetMcpEndpoint',
      sourceConfig: 'SourceConfig',
      sourceDeleteSyncEnabled: 'SourceDeleteSyncEnabled',
      syncEnabled: 'SyncEnabled',
      syncIntervalMinutes: 'SyncIntervalMinutes',
      userAccessToken: 'UserAccessToken',
      userId: 'UserId',
      userRefreshToken: 'UserRefreshToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiTableMcpEndpoint: 'string',
      chatMemberStaleTtlSeconds: 'number',
      clientId: 'string',
      clientSecret: 'string',
      feishuChatMemberStaleTtlSeconds: 'number',
      knowledgeBaseId: 'string',
      linkId: 'string',
      mcpEndpoint: 'string',
      regionId: 'string',
      selectionMode: 'string',
      selectionRules: 'string',
      sheetMcpEndpoint: 'string',
      sourceConfig: 'string',
      sourceDeleteSyncEnabled: 'boolean',
      syncEnabled: 'boolean',
      syncIntervalMinutes: 'number',
      userAccessToken: 'string',
      userId: 'string',
      userRefreshToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

