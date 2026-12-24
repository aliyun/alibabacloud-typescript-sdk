// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitTranslationTaskShrinkRequest extends $dara.Model {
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
  configShrink?: string;
  /**
   * @remarks
   * The custom terms.
   * >Notice: Custom terms are for reference only. The actual translation results may vary. The final output shall prevail.</notice>
   * 
   * @example
   * [{"SourceTerm":"dog", "TargetTerm":"dog"}]
   */
  customTermsShrink?: string;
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
      configShrink: 'Config',
      customTermsShrink: 'CustomTerms',
      taskId: 'TaskId',
      useNewCommercialFlow: 'UseNewCommercialFlow',
    };
  }

  static types(): { [key: string]: any } {
    return {
      APIKey: 'string',
      baseTaskId: 'string',
      configShrink: 'string',
      customTermsShrink: 'string',
      taskId: 'string',
      useNewCommercialFlow: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

