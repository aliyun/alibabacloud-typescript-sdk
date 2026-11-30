// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKBSyncLinkRequest extends $dara.Model {
  /**
   * @remarks
   * The endpoint of the DingTalk AI Tables MCP server.
   * 
   * @example
   * https://mcp-gw.dingtalk.com/server/example
   */
  aiTableMcpEndpoint?: string;
  /**
   * @remarks
   * The validity period of the successful chat member snapshot for fallback reuse, in seconds. Applicable to DINGTALK and FEISHU synchronization links. If this field is explicitly configured, it takes precedence. If not configured, FEISHU falls back to FeishuChatMemberStaleTtlSeconds. A value of -1 indicates that the snapshot never expires. A value of 0 disables snapshot fallback reuse. A positive integer indicates the maximum age of a successful snapshot in the same workspace, enterprise, and chat group allowed for reuse. If omitted, FEISHU falls back to the legacy dedicated field. If neither is configured, the default value is -1.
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
   * The client secret.
   * 
   * @example
   * example-client-secret
   */
  clientSecret?: string;
  /**
   * @remarks
   * The description of the synchronization link.
   * 
   * @example
   * testDesc
   */
  description?: string;
  /**
   * @remarks
   * The validity period of the successful Feishu chat member snapshot for fallback reuse, in seconds. Can be explicitly set only for FEISHU synchronization links. A value of -1 indicates that the snapshot never expires. A value of 0 disables snapshot fallback reuse. A positive integer indicates the maximum age of a snapshot allowed for reuse. Default value: -1. If omitted, -1 takes effect.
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
   * The name of the synchronization link.
   * 
   * This parameter is required.
   * 
   * @example
   * testName
   */
  linkName?: string;
  /**
   * @remarks
   * The endpoint of the DingTalk Docs MCP server.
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
   * Applicable only to the DINGTALK source. Must be set together with SelectionRules. Valid values: ALL (synchronizes files in the source directory that are not excluded by excludes; includes must be an empty array) and SELECTED (synchronizes only files that match includes and are not excluded by excludes; if includes is empty, no files are selected). New configurations take effect starting from the next synchronization.
   * 
   * @example
   * SELECTED
   */
  selectionMode?: string;
  /**
   * @remarks
   * The file path filtering rules in JSON format. Contains only two required string arrays: includes and excludes. Paths are relative to SourceDir. Exclusion rules take precedence. GLOB is supported: * and ? do not cross directories, and ** matches zero or more directory levels when it occupies a path segment alone. The two arrays can contain a combined maximum of 256 entries. Each entry must be 1 to 512 characters in length. The maximum size of the JSON text is 65,536 UTF-8 bytes. After a file is removed from the synchronization scope, the corresponding document imported by this synchronization link is cleaned up. This does not affect the source file or documents in other synchronization links.
   */
  selectionRules?: string;
  /**
   * @remarks
   * The endpoint of the DingTalk Sheets MCP server.
   * 
   * @example
   * https://mcp-gw.dingtalk.com/server/1a2b3cxxxxxx567?key=d5e6fxxxxxx543
   */
  sheetMcpEndpoint?: string;
  /**
   * @remarks
   * Required only for DINGTALK_MINUTES. The value is a JSON string. The scope field is required. Valid values for scope: SPECIFIC (selects DingTalk Minutes by taskUuids, which must be a non-empty string array), TAG (selects DingTalk Minutes by tagIds, which must be a non-empty string array; results from multiple tags are unioned and deduplicated), and ACCESSIBLE (synchronizes DingTalk Minutes created by and shared with the MCP-authorized identity; historyStartTime is required as the lower bound for the creation time filter, using ISO 8601 format with a time zone, such as 2026-01-01T00:00:00+08:00 or 2026-01-01T00:00:00Z). The selection fields for the three scope values cannot be mixed. The contentMode field is optional. Valid values: SUMMARY (default, summary only), TRANSCRIPT (transcript only), and SUMMARY_AND_TRANSCRIPT (summary and transcript merged into a single Markdown file). Each DingTalk Minute corresponds to one file within each link. Subsequent synchronizations re-read content to detect changes. Narrowing the scope or removing tags does not automatically delete synchronized copies. SPECIFIC example: {"scope":"SPECIFIC","taskUuids":["313233343536373839305f393837363534333231305f31"],"contentMode":"SUMMARY_AND_TRANSCRIPT"}. TAG example: {"scope":"TAG","tagIds":["80f11c70-1d15-4f2f-86d4-b294af913262"],"contentMode":"SUMMARY"}. ACCESSIBLE example: {"scope":"ACCESSIBLE","historyStartTime":"2026-01-01T00:00:00+08:00","contentMode":"TRANSCRIPT"}.
   * 
   * @example
   * {"scope":"SPECIFIC","taskUuids":["313233343536373839305f393837363534333231305f31"],"contentMode":"SUMMARY_AND_TRANSCRIPT"}
   */
  sourceConfig?: string;
  /**
   * @remarks
   * Specifies whether to clean up copies in the current link following confirmed deletions at the source. Default value: false. DINGTALK_MINUTES does not support this feature. Do not pass this parameter or set it to false. Removing a DingTalk Minute from a tag or scope does not automatically delete the synchronized copy. For other sources, this parameter takes effect based on their respective capabilities. Subsequent synchronizations after configuration propagation use the new value.
   * 
   * @example
   * false
   */
  sourceDeleteSyncEnabled?: boolean;
  /**
   * @remarks
   * The address of the source directory for synchronization.
   * 
   * @example
   * https://example.feishu.cn/wiki/space/xxxxxx
   */
  sourceDir?: string;
  /**
   * @remarks
   * The type of the data source. Valid values: OSS, DINGTALK, FEISHU, and SHAREPOINT.
   * 
   * This parameter is required.
   * 
   * @example
   * FEISHU
   */
  sourceType?: string;
  /**
   * @remarks
   * The synchronization interval, in minutes.
   * 
   * @example
   * 30
   */
  syncIntervalMinutes?: number;
  /**
   * @remarks
   * The source tenant ID. Required when SourceType is SHAREPOINT (Entra tenant ID), FEISHU (tenant_key), or DINGTALK (corpId). Not required when SourceType is OSS.
   * 
   * @example
   * 63eexxxx-xxxx-xxxx-xxxx-xxxxxx090f82
   */
  tenantId?: string;
  /**
   * @remarks
   * The Feishu user access token. Used only when the application identity cannot expand chat members because the bot is not in the chat group.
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
   * The Feishu user refresh token. Must be provided together with UserAccessToken to automatically rotate the fallback identity for chat member expansion.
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
      description: 'Description',
      feishuChatMemberStaleTtlSeconds: 'FeishuChatMemberStaleTtlSeconds',
      knowledgeBaseId: 'KnowledgeBaseId',
      linkName: 'LinkName',
      mcpEndpoint: 'McpEndpoint',
      regionId: 'RegionId',
      selectionMode: 'SelectionMode',
      selectionRules: 'SelectionRules',
      sheetMcpEndpoint: 'SheetMcpEndpoint',
      sourceConfig: 'SourceConfig',
      sourceDeleteSyncEnabled: 'SourceDeleteSyncEnabled',
      sourceDir: 'SourceDir',
      sourceType: 'SourceType',
      syncIntervalMinutes: 'SyncIntervalMinutes',
      tenantId: 'TenantId',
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
      description: 'string',
      feishuChatMemberStaleTtlSeconds: 'number',
      knowledgeBaseId: 'string',
      linkName: 'string',
      mcpEndpoint: 'string',
      regionId: 'string',
      selectionMode: 'string',
      selectionRules: 'string',
      sheetMcpEndpoint: 'string',
      sourceConfig: 'string',
      sourceDeleteSyncEnabled: 'boolean',
      sourceDir: 'string',
      sourceType: 'string',
      syncIntervalMinutes: 'number',
      tenantId: 'string',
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

