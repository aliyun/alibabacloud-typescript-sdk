// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAppTranslateConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID.
   * 
   * This parameter is required.
   * 
   * @example
   * WS20250731233102000001
   */
  bizId?: string;
  /**
   * @remarks
   * The display mode of the frontend switcher. Valid values: floating (default), selector, and preset.
   * 
   * @example
   * floating
   */
  displayMode?: string;
  /**
   * @remarks
   * Specifies whether the translation feature is enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * Specifies whether to skip real-time translation when a crawler user agent is detected. Default value: false.
   * 
   * @example
   * false
   */
  skipBotTranslate?: boolean;
  /**
   * @remarks
   * The standard code of the website source language, such as zh-CN. This parameter is required when translation is enabled.
   * 
   * @example
   * zh-CN
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The list of standard codes for enabled target languages. This parameter is required when translation is enabled and must contain at least one item.
   */
  targetLanguages?: string[];
  /**
   * @remarks
   * The target DOM CSS selector when displayMode is set to selector.
   * 
   * @example
   * #lang-switch
   */
  targetSelector?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      displayMode: 'DisplayMode',
      enabled: 'Enabled',
      skipBotTranslate: 'SkipBotTranslate',
      sourceLanguage: 'SourceLanguage',
      targetLanguages: 'TargetLanguages',
      targetSelector: 'TargetSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      displayMode: 'string',
      enabled: 'boolean',
      skipBotTranslate: 'boolean',
      sourceLanguage: 'string',
      targetLanguages: { 'type': 'array', 'itemType': 'string' },
      targetSelector: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targetLanguages)) {
      $dara.Model.validateArray(this.targetLanguages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

