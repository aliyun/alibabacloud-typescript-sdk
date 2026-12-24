// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpUpdateTemplateRuleStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the recognition model. You can obtain the ID by calling SddpGetTemplate.
   * 
   * This parameter is required.
   * 
   * @example
   * 2601
   */
  id?: number;
  /**
   * @remarks
   * The language of the localizable text in the response. Common values are zh_cn (Simplified Chinese) and en_us (English).
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The AI recognition switch. A value of `1` indicates that AI recognition is enabled for the model, and a value of `0` indicates that AI recognition is disabled. The model switch is managed separately by Status. If you only want to modify the model switch, you can omit this parameter to retain the existing setting.
   * 
   * @example
   * 1
   */
  llmStatus?: number;
  /**
   * @remarks
   * The model switch. A value of `1` indicates that the model is enabled for recognition, and a value of `0` indicates that the model is disabled. This parameter can be used to adjust the data categories covered by the fixed recognition template for OSS. If you only want to modify the AI recognition switch, you can omit this parameter to retain the existing setting.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      lang: 'Lang',
      llmStatus: 'LlmStatus',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      lang: 'string',
      llmStatus: 'number',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

