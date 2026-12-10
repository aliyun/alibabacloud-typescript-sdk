// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteLlmTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the model to be deleted. You can call the [ListLlmTemplates](~~ListLlmTemplates~~) operation to obtain the ID. Use the `LlmTemplateId` of the specific model, and do not use the model group ID or provider template ID.
   * 
   * The model must exist and be manageable by the current account. If the model has been deleted or does not exist, `LlmTemplate.NotFound` is returned. For the procedure to handle default models, see the operation description.
   * 
   * This parameter is required.
   * 
   * @example
   * llmt-xxxx
   */
  llmTemplateId?: string;
  /**
   * @remarks
   * The ID of the target business group. This parameter is required when you remove an intelligent gear, and optional when you remove a Wuying directory model or intelligent routing. If specified, only model templates in the current group are matched.
   * 
   * @example
   * mt-xxxxxxxx
   */
  modelTemplateId?: string;
  static names(): { [key: string]: string } {
    return {
      llmTemplateId: 'LlmTemplateId',
      modelTemplateId: 'ModelTemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      llmTemplateId: 'string',
      modelTemplateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

