// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataI18nValue } from "./DataI18nValue";


export class GetMcpMarketItemResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The category of the MCP marketplace template.
   * 
   * @example
   * knowledge
   */
  category?: string;
  /**
   * @remarks
   * The description of the MCP service.
   * 
   * @example
   * MCP service for querying knowledge bases
   */
  description?: string;
  /**
   * @remarks
   * The display metadata of the template.
   * 
   * @example
   * {"featured":true,"badge":"Officially Recommended","tags":["Knowledge Base","RAG"]}
   */
  displayMetadata?: { [key: string]: any };
  /**
   * @remarks
   * The multilingual display content organized by BCP-47 language tags. If a language is not matched, the system falls back to the default fields.
   */
  i18n?: { [key: string]: DataI18nValue };
  /**
   * @remarks
   * The icon URL of the MCP marketplace template.
   * 
   * @example
   * https://example.com/mcp-icon.png
   */
  iconUrl?: string;
  /**
   * @remarks
   * The template installation count.
   * 
   * @example
   * 12
   */
  installCount?: number;
  /**
   * @remarks
   * The MCP marketplace template ID.
   * 
   * @example
   * market-1
   */
  marketItemId?: string;
  /**
   * @remarks
   * The MCP type.
   * 
   * @example
   * CODE_PACKAGE
   */
  mcpType?: string;
  /**
   * @remarks
   * The name of the MCP marketplace template.
   * 
   * @example
   * Knowledge
   */
  name?: string;
  /**
   * @remarks
   * The official usage tag.
   * 
   * @example
   * KNOWLEDGE_BASE
   */
  officialTag?: string;
  /**
   * @remarks
   * The MCP protocol.
   * 
   * @example
   * StreamableHTTP
   */
  protocol?: string;
  /**
   * @remarks
   * The usage instructions for the MCP marketplace template.
   * 
   * @example
   * # Knowledge\nKnowledge base query service
   */
  readme?: string;
  /**
   * @remarks
   * The schema version of the template.
   * 
   * @example
   * 1.0
   */
  schemaVersion?: string;
  /**
   * @remarks
   * The input schema of the template, represented as a JSON Schema string.
   * 
   * @example
   * {"type":"object","properties":{"addresses":{"type":"array","items":{"type":"string"}}}}
   */
  templateInputSchema?: string;
  /**
   * @remarks
   * The version of the MCP marketplace template.
   * 
   * @example
   * 1.0.0
   */
  templateVersion?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'category',
      description: 'description',
      displayMetadata: 'displayMetadata',
      i18n: 'i18n',
      iconUrl: 'iconUrl',
      installCount: 'installCount',
      marketItemId: 'marketItemId',
      mcpType: 'mcpType',
      name: 'name',
      officialTag: 'officialTag',
      protocol: 'protocol',
      readme: 'readme',
      schemaVersion: 'schemaVersion',
      templateInputSchema: 'templateInputSchema',
      templateVersion: 'templateVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      description: 'string',
      displayMetadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      i18n: { 'type': 'map', 'keyType': 'string', 'valueType': DataI18nValue },
      iconUrl: 'string',
      installCount: 'number',
      marketItemId: 'string',
      mcpType: 'string',
      name: 'string',
      officialTag: 'string',
      protocol: 'string',
      readme: 'string',
      schemaVersion: 'string',
      templateInputSchema: 'string',
      templateVersion: 'string',
    };
  }

  validate() {
    if(this.displayMetadata) {
      $dara.Model.validateMap(this.displayMetadata);
    }
    if(this.i18n) {
      $dara.Model.validateMap(this.i18n);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMcpMarketItemResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The returned result.
   */
  data?: GetMcpMarketItemResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID used to locate and troubleshoot requests.
   * 
   * @example
   * request-123456
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetMcpMarketItemResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

