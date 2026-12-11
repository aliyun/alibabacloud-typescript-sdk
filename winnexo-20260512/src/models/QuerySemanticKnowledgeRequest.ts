// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySemanticKnowledgeRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the agent. You can call listAuthorizedAgents to obtain the list of USE permissions.
   * 
   * This parameter is required.
   * 
   * @example
   * Sample agent
   */
  agentName?: string;
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is executed with the identity of the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The name of the graph. You can call listGraphs to obtain the graph name.
   * 
   * This parameter is required.
   * 
   * @example
   * string_value
   */
  graphName?: string;
  /**
   * @remarks
   * The proxy user identifier, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). You can pass either this parameter or opsUserId. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). You can pass either this parameter or opsUserCode. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The natural language query.
   * 
   * This parameter is required.
   * 
   * @example
   * string_value
   */
  query?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. For winnexo-cli, pass it explicitly by using --tenant-id.
   * 
   * This parameter is required.
   * 
   * @example
   * 21577
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'agentName',
      appToken: 'appToken',
      graphName: 'graphName',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      query: 'query',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
      appToken: 'string',
      graphName: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      query: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

