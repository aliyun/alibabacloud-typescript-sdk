// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLlmTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The business type. This parameter is required when SmartModel is set to true.
   * 
   * @example
   * 1
   */
  bizType?: number;
  /**
   * @remarks
   * The display language of the model. Valid values:
   * - zh-CN: Simplified Chinese.
   * - en-US: English.
   * - ja-JP: Japanese.
   * - zh-TW: Traditional Chinese.
   * Default value: zh-CN. Currently, zh-TW returns Simplified Chinese, and ja-JP returns English. If the text is not included in Model Studio or the English text is missing, the original source text is retained without automatic translation.
   * 
   * @example
   * en-US
   */
  language?: string;
  /**
   * @remarks
   * The filter for model codes. Fuzzy match is supported.
   * 
   * @example
   * qwen3.6-plus
   */
  llmCode?: string;
  /**
   * @remarks
   * The filter for model template IDs.
   */
  llmTemplateIds?: string[];
  /**
   * @remarks
   * The ID of the associated model group.
   * 
   * @example
   * mt-xxxx
   */
  modelTemplateId?: string;
  /**
   * @remarks
   * The page number. Pages start from page 1. If you set this parameter to 0, the system returns the same result as page 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the parent model provider template.
   * 
   * @example
   * mpt-xxxx
   */
  providerTemplateId?: string;
  /**
   * @remarks
   * Specifies whether to query smart models. If you set this parameter to true, only LLMs under system-preset smart models are returned, and BizType is required. Default value: false.
   * 
   * @example
   * false
   */
  smartModel?: boolean;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      language: 'Language',
      llmCode: 'LlmCode',
      llmTemplateIds: 'LlmTemplateIds',
      modelTemplateId: 'ModelTemplateId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      providerTemplateId: 'ProviderTemplateId',
      smartModel: 'SmartModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'number',
      language: 'string',
      llmCode: 'string',
      llmTemplateIds: { 'type': 'array', 'itemType': 'string' },
      modelTemplateId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      providerTemplateId: 'string',
      smartModel: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.llmTemplateIds)) {
      $dara.Model.validateArray(this.llmTemplateIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

