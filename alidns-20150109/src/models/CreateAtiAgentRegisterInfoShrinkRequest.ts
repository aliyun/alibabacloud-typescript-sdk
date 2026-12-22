// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAtiAgentRegisterInfoShrinkRequest extends $dara.Model {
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
  endpointsShrink?: string;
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
      endpointsShrink: 'Endpoints',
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
      endpointsShrink: 'string',
      registrantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

