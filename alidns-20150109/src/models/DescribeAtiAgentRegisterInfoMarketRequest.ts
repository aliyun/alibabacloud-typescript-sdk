// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAtiAgentRegisterInfoMarketRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the endpoint that the agent uses to provide external services.
   * 
   * @example
   * example.com
   */
  agentHost?: string;
  /**
   * @remarks
   * The agent version.
   * 
   * @example
   * 5.0.1
   */
  agentVersion?: string;
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate a value on your client to ensure that the value is unique across different requests. The ClientToken parameter supports only ASCII characters and can be up to 64 characters in length.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cC.....
   */
  clientToken?: string;
  /**
   * @remarks
   * The maximum number of entries to return for this request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query.
   * 
   * @example
   * 4698691
   */
  nextToken?: string;
  /**
   * @remarks
   * The trust and authentication level of the agent. Valid values:
   * - BASIC: Basic authentication.
   * - ENHANCED: Enhanced authentication.
   * - HIGHEST: Highest authentication.
   * 
   * @example
   * BASIC
   */
  trustLevel?: string;
  static names(): { [key: string]: string } {
    return {
      agentHost: 'AgentHost',
      agentVersion: 'AgentVersion',
      clientToken: 'ClientToken',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      trustLevel: 'TrustLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentHost: 'string',
      agentVersion: 'string',
      clientToken: 'string',
      maxResults: 'number',
      nextToken: 'string',
      trustLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

