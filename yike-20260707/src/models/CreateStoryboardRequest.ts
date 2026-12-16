// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateStoryboardRequest extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio. Valid values: 16:9, 9:16, 4:3, and 3:4. Other values are rejected. Default value: 9:16.
   * 
   * @example
   * 9:16
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The optional configuration parameters used when running a custom action.
   * 
   * @example
   * [{\"paramKey\":\"bizDate\",\"paramType\":\"STRING\",\"paramValue\":\"20260418\"}]
   */
  customParams?: string;
  /**
   * @remarks
   * The language. Default value: zh.
   * Supported languages: ar, de, en, es, fr, hi, id, ja, ko, ms, pt, ru, th, vi, yue, zh, and zh-tw.
   * 
   * - ar: Arabic
   * - de: German
   * - en: English
   * - es: Spanish
   * - fr: French
   * - hi: Hindi
   * - id: Indonesian
   * - ja: Japanese
   * - ko: Korean
   * - ms: Malay
   * - pt: Portuguese
   * - ru: Russian
   * - th: Thai
   * - vi: Vietnamese
   * - yue: Cantonese
   * - zh: Chinese
   * - zh-tw: Traditional Chinese
   * 
   * @example
   * zh
   */
  language?: string;
  /**
   * @remarks
   * The name of the storyboard. The name can be up to 64 characters in length. This parameter is optional and used only for display purposes.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The resolution. Valid values: 720P and 1080P. Default value: 1080P.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The scenario type. This is a scenario semantic declaration at the same level as StoryboardType, which determines the engine type used for delivering shot natural language semantics. This parameter is required when StoryboardType is set to marketing. Valid values: briefing-voiceover (news voiceover broadcasting) and creator-sales-oneshot (influencer sales one-shot). For other StoryboardType values, the default value is the StoryboardType itself. If explicitly specified, the value must match the StoryboardType. Otherwise, the request is rejected.
   * 
   * @example
   * briefing-voiceover
   */
  scriptType?: string;
  /**
   * @remarks
   * The URL used to download the script content.
   * 
   * @example
   * http://aiacs.comm/verify***
   */
  scriptUrl?: string;
  /**
   * @remarks
   * The storyboard type. Valid values: marketing (marketing scenarios), shortDrama (short drama scenarios), and general (general scenarios).
   * 
   * This parameter is required.
   * 
   * @example
   * marketing
   */
  storyboardType?: string;
  /**
   * @remarks
   * The description of the visual style. The description can be up to 512 characters in length.
   * 
   * @example
   * Minimalist tech style with bright colors
   */
  style?: string;
  /**
   * @remarks
   * The custom parameters. The value must be a JSON-formatted string.
   * 
   * @example
   * {"test": "test123"}
   */
  userData?: string;
  /**
   * @remarks
   * The video model.
   * 
   * @example
   * Wonder-Pro
   */
  videoModel?: string;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      customParams: 'CustomParams',
      language: 'Language',
      name: 'Name',
      resolution: 'Resolution',
      scriptType: 'ScriptType',
      scriptUrl: 'ScriptUrl',
      storyboardType: 'StoryboardType',
      style: 'Style',
      userData: 'UserData',
      videoModel: 'VideoModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      customParams: 'string',
      language: 'string',
      name: 'string',
      resolution: 'string',
      scriptType: 'string',
      scriptUrl: 'string',
      storyboardType: 'string',
      style: 'string',
      userData: 'string',
      videoModel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

