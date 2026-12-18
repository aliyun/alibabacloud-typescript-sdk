// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SinkLingqueKnowledgeBaseParameters extends $dara.Model {
  /**
   * @remarks
   * The AgentKey of the Chatbot workspace, used to identify the workspace to which the target knowledge base belongs. You must obtain the AgentKey after your account is added to the whitelist by Chatbot. You can view the AgentKey in the Chatbot console.
   * 
   * This parameter is required.
   * 
   * @example
   * 1a2b3c4d5e6f****
   */
  agentKey?: string;
  /**
   * @remarks
   * The category ID of the Chatbot knowledge base. The category must belong to the workspace specified by AgentKey. You can view the category ID in the Chatbot console. If the category ID does not exist or belongs to a different workspace, the Cat.NotFound.CatNotFound error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567
   */
  categoryId?: number;
  /**
   * @remarks
   * The document parsing and chunking configuration. This is a JSON string that follows the same format as the Config parameter of the Chatbot CreateDoc operation. If this parameter is not specified, the default parsing and chunking policy of Chatbot is used.
   * 
   * @example
   * {}
   */
  config?: string;
  /**
   * @remarks
   * The effective end time of the document. The time must be in UTC and in the same format as StartDate. If this parameter is not specified, the effective end time is not set or modified.
   * 
   * @example
   * 2027-12-14T00:00:00Z
   */
  endDate?: string;
  /**
   * @remarks
   * The name of the Resource Access Management (RAM) role that EventBridge is authorized to assume under your account to access the Chatbot knowledge base. You must create the role in the RAM console and set the trusted service to Event Bus.
   * 
   * This parameter is required.
   * 
   * @example
   * AliyunEventBridgeDefaultRole
   */
  roleName?: string;
  /**
   * @remarks
   * The effective start time of the document. The time must be in UTC and in the yyyy-MM-dd\"T\"HH:mm:ss\"Z\" format. If this parameter is not specified, the effective start time is not set or modified.
   * 
   * @example
   * 2026-12-14T00:00:00Z
   */
  startDate?: string;
  /**
   * @remarks
   * The list of tag IDs. This parameter follows the same format as the TagIds parameter (List<Long>) of the Chatbot CreateDoc or SyncDoc operation. If a specified tag does not exist, the Gtag.NotFound.Tag error is returned.
   * 
   * @example
   * [123,456]
   */
  tagIds?: number[];
  static names(): { [key: string]: string } {
    return {
      agentKey: 'AgentKey',
      categoryId: 'CategoryId',
      config: 'Config',
      endDate: 'EndDate',
      roleName: 'RoleName',
      startDate: 'StartDate',
      tagIds: 'TagIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentKey: 'string',
      categoryId: 'number',
      config: 'string',
      endDate: 'string',
      roleName: 'string',
      startDate: 'string',
      tagIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.tagIds)) {
      $dara.Model.validateArray(this.tagIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

