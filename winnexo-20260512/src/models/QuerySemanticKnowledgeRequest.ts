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
   * The platform application token issued by the console. If provided, the operation is executed as the user specified by opsUserId or opsUserCode.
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
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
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

