// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkFlowTemplateRequest extends $dara.Model {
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
   * The IDs of the approval nodes. Separate multiple node IDs with commas. You can call the ListWorkflowNode operation to obtain the node IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 1,2
   */
  nodeIdList?: string;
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
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      nodeIdList: 'string',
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

