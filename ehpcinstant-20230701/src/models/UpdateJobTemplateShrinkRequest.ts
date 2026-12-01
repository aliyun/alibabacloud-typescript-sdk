// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateJobTemplateShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the template.
   */
  jobTemplateConfigShrink?: string;
  /**
   * @remarks
   * The description of the template.
   * 
   * @example
   * Demo
   */
  jobTemplateDescription?: string;
  /**
   * @remarks
   * The ID of the job template.
   * 
   * This parameter is required.
   * 
   * @example
   * jt-xxxx
   */
  jobTemplateId?: string;
  /**
   * @remarks
   * The name of the template.
   * 
   * @example
   * my-template
   */
  jobTemplateName?: string;
  static names(): { [key: string]: string } {
    return {
      jobTemplateConfigShrink: 'JobTemplateConfig',
      jobTemplateDescription: 'JobTemplateDescription',
      jobTemplateId: 'JobTemplateId',
      jobTemplateName: 'JobTemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobTemplateConfigShrink: 'string',
      jobTemplateDescription: 'string',
      jobTemplateId: 'string',
      jobTemplateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

