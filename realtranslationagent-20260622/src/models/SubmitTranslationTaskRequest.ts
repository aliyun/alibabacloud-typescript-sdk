// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitTranslationTaskRequestConfigVideoOutput extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to use custom subtitles.
   */
  customSubtitleEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to generate dubbing for the translated text.
   */
  dubbingEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable lip sync.
   */
  lipSyncEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to erase the subtitles in the original video.
   */
  sourceSubtitleErased?: boolean;
  /**
   * @remarks
   * Specifies whether to display only the translated text or bilingual subtitles.
   * 
   * @example
   * TARGET
   */
  subtitleContent?: string;
  /**
   * @remarks
   * Specifies whether to display subtitles on the screen.
   */
  subtitleEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to deliver additional SRT and ASS subtitle files.
   */
  subtitleFileEnabled?: boolean;
  /**
   * @remarks
   * The position of the subtitles.
   * 
   * @example
   * BOTTOM
   */
  subtitlePosition?: string;
  static names(): { [key: string]: string } {
    return {
      customSubtitleEnabled: 'CustomSubtitleEnabled',
      dubbingEnabled: 'DubbingEnabled',
      lipSyncEnabled: 'LipSyncEnabled',
      sourceSubtitleErased: 'SourceSubtitleErased',
      subtitleContent: 'SubtitleContent',
      subtitleEnabled: 'SubtitleEnabled',
      subtitleFileEnabled: 'SubtitleFileEnabled',
      subtitlePosition: 'SubtitlePosition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customSubtitleEnabled: 'boolean',
      dubbingEnabled: 'boolean',
      lipSyncEnabled: 'boolean',
      sourceSubtitleErased: 'boolean',
      subtitleContent: 'string',
      subtitleEnabled: 'boolean',
      subtitleFileEnabled: 'boolean',
      subtitlePosition: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitTranslationTaskRequestConfig extends $dara.Model {
  /**
   * @remarks
   * The agent ID explicitly passed to the Agent Console platform.
   * 
   * @example
   * app-11111111
   */
  agent?: string;
  /**
   * @remarks
   * The agent ID explicitly passed to the Agent Console platform.
   * 
   * @example
   * app-11111111
   */
  agentId?: string;
  /**
   * @remarks
   * The font.
   * - For a new task, obtain the font from the UploadTranslationFile operation.
   * - For a historical task that is resubmitted for translation, obtain the font from the GetTranslationTask operation.
   * 
   * @example
   * Arial
   */
  font?: string;
  /**
   * @remarks
   * The source language of the file.
   * 
   * This parameter is required.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The translation style. This parameter takes effect only when the file to be translated is a PPT file.
   * 
   * @example
   * minimal
   */
  style?: string;
  /**
   * @remarks
   * The target language.
   * 
   * This parameter is required.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * The video subtitle and dubbing options. This parameter takes effect only for video tasks.
   */
  videoOutput?: SubmitTranslationTaskRequestConfigVideoOutput;
  static names(): { [key: string]: string } {
    return {
      agent: 'Agent',
      agentId: 'AgentId',
      font: 'Font',
      sourceLanguage: 'SourceLanguage',
      style: 'Style',
      targetLanguage: 'TargetLanguage',
      videoOutput: 'VideoOutput',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agent: 'string',
      agentId: 'string',
      font: 'string',
      sourceLanguage: 'string',
      style: 'string',
      targetLanguage: 'string',
      videoOutput: SubmitTranslationTaskRequestConfigVideoOutput,
    };
  }

  validate() {
    if(this.videoOutput && typeof (this.videoOutput as any).validate === 'function') {
      (this.videoOutput as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitTranslationTaskRequestCustomTerms extends $dara.Model {
  /**
   * @remarks
   * The source term.
   * 
   * @example
   * dog
   */
  sourceTerm?: string;
  /**
   * @remarks
   * The target term.
   * 
   * @example
   * dog
   */
  targetTerm?: string;
  static names(): { [key: string]: string } {
    return {
      sourceTerm: 'SourceTerm',
      targetTerm: 'TargetTerm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceTerm: 'string',
      targetTerm: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitTranslationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The API key that represents the identity of member accounts. You can obtain the API key from the Machine Translation console.
   * 
   * @example
   * sk-0123456789ab****0123456789abcdef
   */
  APIKey?: string;
  /**
   * @remarks
   * The ID of a previously submitted translation task. Pass this parameter when you resubmit a translation task.
   * - You must specify either this parameter or TaskId.
   * 
   * @example
   * f9c35b0453b
   */
  baseTaskId?: string;
  /**
   * @remarks
   * The translation configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *         "SourceLanguage": "zh",
   *         "TargetLanguage": "en",
   *         "Style": "minimal",
   *         "Font": "Arial"
   *     }
   */
  config?: SubmitTranslationTaskRequestConfig;
  /**
   * @remarks
   * The custom terms.
   * >Notice: Custom terms are for reference only. The actual translation results may vary. The final output shall prevail.</notice>
   * 
   * @example
   * [{"SourceTerm":"dog", "TargetTerm":"dog"}]
   */
  customTerms?: SubmitTranslationTaskRequestCustomTerms[];
  /**
   * @remarks
   * The translation task ID.
   * - The task ID obtained from the UploadTranslationFile operation.
   * - You must specify either this parameter or BaseTaskId.
   * 
   * @example
   * f9c35b0453b
   */
  taskId?: string;
  /**
   * @remarks
   * Specifies whether to use the new commercial billing. If you set this parameter to true, members without bound seats are allowed to submit translations, and billing occurs when the download link for the translated text is obtained for the first time. If you set this parameter to false or do not pass this parameter, the legacy billing method is used.
   */
  useNewCommercialFlow?: boolean;
  static names(): { [key: string]: string } {
    return {
      APIKey: 'APIKey',
      baseTaskId: 'BaseTaskId',
      config: 'Config',
      customTerms: 'CustomTerms',
      taskId: 'TaskId',
      useNewCommercialFlow: 'UseNewCommercialFlow',
    };
  }

  static types(): { [key: string]: any } {
    return {
      APIKey: 'string',
      baseTaskId: 'string',
      config: SubmitTranslationTaskRequestConfig,
      customTerms: { 'type': 'array', 'itemType': SubmitTranslationTaskRequestCustomTerms },
      taskId: 'string',
      useNewCommercialFlow: 'boolean',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    if(Array.isArray(this.customTerms)) {
      $dara.Model.validateArray(this.customTerms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

