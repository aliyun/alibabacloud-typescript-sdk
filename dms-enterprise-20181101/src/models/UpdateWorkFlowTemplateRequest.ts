// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWorkFlowTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the approval template.
   * 
   * This parameter is required.
   * 
   * @example
   * For test use
   */
  comment?: string;
  /**
   * @remarks
   * The IDs of the approval nodes. Separate multiple node IDs with commas. You can call ListWorkflowNode to obtain the node IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 1,2
   */
  nodeIdList?: string;
  /**
   * @remarks
   * The ID of the approval template.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  templateId?: number;
  /**
   * @remarks
   * The name of the approval template.
   * 
   * This parameter is required.
   * 
   * @example
   * TestTemplate
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      nodeIdList: 'NodeIdList',
      templateId: 'TemplateId',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      nodeIdList: 'string',
      templateId: 'number',
      templateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

