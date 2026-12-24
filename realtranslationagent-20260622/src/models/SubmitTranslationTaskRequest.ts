// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitTranslationTaskRequestConfig extends $dara.Model {
  agent?: string;
  /**
   * @remarks
   * The agent ID of the Agent Console platform.
   * 
   * @example
   * app-11111111
   */
  agentId?: string;
  /**
   * @remarks
   * The font.
   * - For a new task, obtain the font from UploadTranslationFile.
   * - For a resubmitted historical task, obtain the font from GetTranslationTask.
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
  static names(): { [key: string]: string } {
    return {
      agent: 'Agent',
      agentId: 'AgentId',
      font: 'Font',
      sourceLanguage: 'SourceLanguage',
      style: 'Style',
      targetLanguage: 'TargetLanguage',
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
    };
  }

  validate() {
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
   * The API key for the identity of member accounts. You can obtain the API key from the Ruiyibao console.
   * 
   * @example
   * sk-0123456789ab****0123456789abcdef
   */
  APIKey?: string;
  /**
   * @remarks
   * The ID of a previously submitted translation task. Specify this parameter when you resubmit a translation task.
   * - Specify either this parameter or TaskId.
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
   * - The task ID obtained from UploadTranslationFile.
   * - Specify either this parameter or BaseTaskId.
   * 
   * @example
   * f9c35b0453b
   */
  taskId?: string;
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

