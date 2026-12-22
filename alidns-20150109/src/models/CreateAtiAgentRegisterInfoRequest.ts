// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAtiAgentRegisterInfoRequestEndpoints extends $dara.Model {
  /**
   * @remarks
   * The actual service address of the agent endpoint, which is the HTTPS entry point for the online agent. This field is required and can be up to 500 characters in length.
   * - Example: https://my-agent.example.com/mcp
   * 
   * Purpose: After a caller discovers the agent through DNS, the caller can use this URL to initiate a connection directly. This is the actual online address of the agent.
   * 
   * @example
   * https://www.example.com/mcp
   */
  agentUrl?: string;
  /**
   * @remarks
   * An optional URL that points to the metadata description file of the agent, which is typically in JSON format. Purpose: This URL allows other agents or clients to automatically discover the capability descriptions of the agent before connecting, including:
   * - Features supported by the agent
   * - Input/output formats
   * - Version information
   * - Other capability declarations
   * 
   * @example
   * // https://my-agent.example.com/.well-known/agent.json
   * {
   *   "name": "Smart Customer Service Assistant",
   *   "version": "1.2.0",
   *   "protocol": "MCP",
   *   "description": "An intelligent customer service agent that provides product consultation, order inquiry, and after-sales services.",
   *   "capabilities": {
   *     "tools": [
   *       { "name": "order_query", "description": "Query order status" },
   *       { "name": "product_search", "description": "Search product information" },
   *       { "name": "refund_request", "description": "Initiate a refund request" }
   *     ],
   *     "resources": [
   *       { "uri": "faq://knowledge-base", "description": "FAQ knowledge base" }
   *     ]
   *   },
   *   "endpoint": {
   *     "url": "https://my-agent.example.com/mcp",
   *     "transport": ["STREAMABLE-HTTP", "SSE"]
   *   },
   *   "policy": {
   *     "authentication": "mTLS",
   *     "rateLimit": "100/min"
   *   }
   * }
   */
  metadataUrl?: string;
  /**
   * @remarks
   * Specifies the communication protocol standard that the agent endpoint follows, which determines how callers interact with the agent:
   * Protocol | Description
   * - MCP: Model Context Protocol, an agent tool calling protocol introduced by Anthropic.
   * - A2A: Agent-to-Agent Protocol, a cross-agent communication protocol introduced by Google.
   * - OpenAPI: Standard RESTful API specification (Swagger/OpenAPI).
   * 
   * Purpose: Other agents or clients use this protocol identifier to determine how to communicate with the agent. For example, the MCP protocol uses the MCP SDK, A2A uses the A2A SDK, and OpenAPI uses standard HTTP requests.
   * 
   * @example
   * A2A
   */
  protocol?: string;
  /**
   * @remarks
   * The transport method.
   * 
   * @example
   * ["STREAMABLE-HTTP"]
   */
  transports?: string[];
  static names(): { [key: string]: string } {
    return {
      agentUrl: 'AgentUrl',
      metadataUrl: 'MetadataUrl',
      protocol: 'Protocol',
      transports: 'Transports',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentUrl: 'string',
      metadataUrl: 'string',
      protocol: 'string',
      transports: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.transports)) {
      $dara.Model.validateArray(this.transports);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAtiAgentRegisterInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the agent capabilities.
   * 
   * @example
   * Payment service
   */
  agentDescription?: string;
  /**
   * @remarks
   * The display name of the agent.
   * 
   * This parameter is required.
   * 
   * @example
   * TestAgent
   */
  agentDisplayName?: string;
  /**
   * @remarks
   * The domain name of the endpoint that the agent uses to provide external services.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  agentHost?: string;
  /**
   * @remarks
   * The subdomain of the agent endpoint. This is required only in shared domain name mode and is used to uniquely identify the agent under the shared parent domain name.
   * 
   * @example
   * agent.example.com
   */
  agentSubHost?: string;
  /**
   * @remarks
   * The version of the agent.
   * 
   * This parameter is required.
   * 
   * @example
   * 1.0.1
   */
  agentVersion?: string;
  /**
   * @remarks
   * Ensures idempotency. The same value takes effect only once within 3 minutes.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cC.....
   */
  clientToken?: string;
  /**
   * @remarks
   * The domain name mode of the agent, which is used to determine the relationship between the access hostname and the identity hostname. In independent domain name mode, the two are the same. In shared domain name mode, an additional subdomain must be used as the identity hostname.
   * 
   * @example
   * INDEPENDENT
   */
  domainMode?: string;
  /**
   * @remarks
   * The endpoint information of the agent.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"AgentUrl":"https://www.example.com/mcp","Protocol":"A2A","Transports":["STREAMABLE-HTTP"]}]
   */
  endpoints?: CreateAtiAgentRegisterInfoRequestEndpoints[];
  /**
   * @remarks
   * The ID of the real-name verified registrant. Obtain this ID by calling the real-name verification API operation or from the ATS console.
   * 
   * This parameter is required.
   * 
   * @example
   * 2072277378616354816
   */
  registrantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentDescription: 'AgentDescription',
      agentDisplayName: 'AgentDisplayName',
      agentHost: 'AgentHost',
      agentSubHost: 'AgentSubHost',
      agentVersion: 'AgentVersion',
      clientToken: 'ClientToken',
      domainMode: 'DomainMode',
      endpoints: 'Endpoints',
      registrantId: 'RegistrantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentDescription: 'string',
      agentDisplayName: 'string',
      agentHost: 'string',
      agentSubHost: 'string',
      agentVersion: 'string',
      clientToken: 'string',
      domainMode: 'string',
      endpoints: { 'type': 'array', 'itemType': CreateAtiAgentRegisterInfoRequestEndpoints },
      registrantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpoints)) {
      $dara.Model.validateArray(this.endpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

