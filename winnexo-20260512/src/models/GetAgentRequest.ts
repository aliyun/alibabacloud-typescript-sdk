// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the digital worker, represented as a decimal string. This parameter is mutually exclusive with operatingObjectName.
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * The platform application token issued by the console. When using an application proxy identity, specify the delegated user by opsUserId or opsUserCode based on the application configuration.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The technical name of the graph used to distinguish historical workers with the same name. This parameter can be passed only when querying by operatingObjectName.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * The technical name of the digital worker. This parameter is mutually exclusive with agentId. When querying historical workers with the same name, you can use this parameter together with graphName for precise positioning.
   * 
   * @example
   * sales_assistant
   */
  operatingObjectName?: string;
  /**
   * @remarks
   * The user code of the delegated user within the tenant. This parameter is used only when the proxy identity type of the application is source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo user ID of the delegated user. This parameter is used only when the proxy identity type of the application is winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The ID of the target tenant. If omitted, the default tenant of the caller is used. The caller must have access permissions for the tenant.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      appToken: 'appToken',
      graphName: 'graphName',
      operatingObjectName: 'operatingObjectName',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appToken: 'string',
      graphName: 'string',
      operatingObjectName: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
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

