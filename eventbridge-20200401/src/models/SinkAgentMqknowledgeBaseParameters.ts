// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SinkAgentMQKnowledgeBaseParameters extends $dara.Model {
  /**
   * @remarks
   * The AgentMQ data catalog to which the destination knowledge base belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * my_catalog
   */
  catalog?: string;
  /**
   * @remarks
   * The knowledge base ID returned by AgentMQ, which must correspond to the specified catalog, namespace, and knowledge base name.
   * 
   * This parameter is required.
   * 
   * @example
   * kb-0123456789abcdef
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The name of the AgentMQ knowledge base in the specified namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * my-knowledge-base
   */
  knowledgeBaseName?: string;
  /**
   * @remarks
   * The namespace to which the destination knowledge base belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * my_namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The name of the RAM role that authorizes EventBridge to write to the destination knowledge base.
   * 
   * This parameter is required.
   * 
   * @example
   * EventBridgeInvokeAgentMQRole
   */
  roleName?: string;
  static names(): { [key: string]: string } {
    return {
      catalog: 'Catalog',
      knowledgeBaseId: 'KnowledgeBaseId',
      knowledgeBaseName: 'KnowledgeBaseName',
      namespace: 'Namespace',
      roleName: 'RoleName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalog: 'string',
      knowledgeBaseId: 'string',
      knowledgeBaseName: 'string',
      namespace: 'string',
      roleName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

