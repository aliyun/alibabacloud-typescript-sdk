// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VideoTranslationRequest extends $dara.Model {
  /**
   * @remarks
   * The font business code.
   * 
   * @example
   * BizCode
   */
  bizCode?: string;
  /**
   * @remarks
   * The list of translation capabilities. Valid values: speech and visual. You can select both. At least one capability must be specified. Duplicate values are not accepted.
   * 
   * This parameter is required.
   */
  capabilities?: string[];
  /**
   * @remarks
   * Specifies whether to enable lip sync. Default value: false.
   * 
   * @example
   * false
   */
  enableLipSync?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the quality check for on-screen text processing. This parameter takes effect only when the Capabilities parameter includes visual and is explicitly set to true. If only speech is selected, this parameter is ignored. The system does not perform quality checks, return quality check fields, or report errors due to this parameter. Enabling the quality check may increase the waiting time. Do not enable it unless necessary. Default value: false.
   * 
   * @example
   * false
   */
  enableQualityCheck?: boolean;
  /**
   * @remarks
   * Specifies whether to enable speech clarity enhancement. Default value: false. This parameter takes effect only when Capabilities includes speech.
   */
  enhanceSpeechClarity?: boolean;
  /**
   * @remarks
   * Specifies whether to only erase on-screen text without translation. This parameter is valid only when the Capabilities parameter includes visual. Valid values:
   * - true: Erases only the on-screen text without translation.
   * - false: Translates the on-screen text.
   * Default value: false.
   * 
   * @example
   * false
   */
  eraseOnly?: boolean;
  /**
   * @remarks
   * Specifies whether to erase brand logos. This parameter is valid only when the Capabilities parameter includes visual. Valid values:
   * - true: Erases brand logos.
   * - false: Retains brand logos.
   * Default value: false. This parameter is independent of the EraseOnly parameter.
   * 
   * @example
   * false
   */
  removeLogo?: boolean;
  /**
   * @remarks
   * The language of the original video (source language). For supported languages, see Language support.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * Specifies the subtitle processing mode. This parameter is valid only when the Capabilities parameter includes speech. Valid values:
   * - erase: Erases only the original subtitles.
   * - replace: Replaces the original subtitles with translated subtitles. The original subtitles are erased and subtitles synchronized with the translated speech are added.
   * - If this parameter is not specified, the original subtitles are not processed. The original subtitles are not erased and no new subtitles are added.
   * 
   * @example
   * replace
   */
  subtitleMode?: string;
  /**
   * @remarks
   * Required when the Capabilities parameter includes speech. If only visual is included and EraseOnly is set to true, this parameter is optional and is ignored if provided. Required in all other cases.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * The URL of the video (MP4/MOV, ≤ 200 MB).
   * 
   * This parameter is required.
   * 
   * @example
   * https://cdn.example.com/product-demo.mp4
   */
  videoUrl?: string;
  static names(): { [key: string]: string } {
    return {
      bizCode: 'BizCode',
      capabilities: 'Capabilities',
      enableLipSync: 'EnableLipSync',
      enableQualityCheck: 'EnableQualityCheck',
      enhanceSpeechClarity: 'EnhanceSpeechClarity',
      eraseOnly: 'EraseOnly',
      removeLogo: 'RemoveLogo',
      sourceLanguage: 'SourceLanguage',
      subtitleMode: 'SubtitleMode',
      targetLanguage: 'TargetLanguage',
      videoUrl: 'VideoUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizCode: 'string',
      capabilities: { 'type': 'array', 'itemType': 'string' },
      enableLipSync: 'boolean',
      enableQualityCheck: 'boolean',
      enhanceSpeechClarity: 'boolean',
      eraseOnly: 'boolean',
      removeLogo: 'boolean',
      sourceLanguage: 'string',
      subtitleMode: 'string',
      targetLanguage: 'string',
      videoUrl: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.capabilities)) {
      $dara.Model.validateArray(this.capabilities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

