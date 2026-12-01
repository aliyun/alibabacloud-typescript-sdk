import * as $dara from '@darabonba/typescript';
import { ItemsI18nValue } from "./ItemsI18nValue";
export declare class ListMcpMarketItemsResponseBodyItems extends $dara.Model {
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
     * The MCP service description.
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
    displayMetadata?: {
        [key: string]: any;
    };
    /**
     * @remarks
     * The multilingual display content, organized by BCP-47 language tags. Falls back to default fields if the language is not matched.
     */
    i18n?: {
        [key: string]: ItemsI18nValue;
    };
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
     * The number of times the template has been installed.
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
     * The MCP marketplace template name.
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
     * The readme of the MCP marketplace template.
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
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class ListMcpMarketItemsResponseBody extends $dara.Model {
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
     * The HTTP status code.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The list of query results.
     */
    items?: ListMcpMarketItemsResponseBodyItems[];
    /**
     * @remarks
     * The maximum number of records to return in this query.
     *
     * @example
     * 20
     */
    maxResults?: number;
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
     * The pagination token for querying the next page.
     *
     * @example
     * 20
     */
    nextToken?: string;
    /**
     * @remarks
     * The request ID, used to locate and troubleshoot the request.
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
    /**
     * @remarks
     * The total number of records that match the conditions.
     *
     * @example
     * 12
     */
    totalCount?: number;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
