// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKnowledgeBaseBuildTaskInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token for this creation request. We recommend providing it for automatic retries. Use the same token when retrying the same operation.
   * 
   * @example
   * run-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the associated knowledge base.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The ID of the source task.
   * 
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      knowledgeBaseId: 'KnowledgeBaseId',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      knowledgeBaseId: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

