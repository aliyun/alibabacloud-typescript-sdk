// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitDocTranslateTaskRequestExtConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to display the document translation results bilingually.
   * 
   * @example
   * false
   */
  isBilingual?: boolean;
  /**
   * @remarks
   * Specifies whether to translate images in the PDF document.
   * 
   * @example
   * false
   */
  skipImgTrans?: boolean;
  static names(): { [key: string]: string } {
    return {
      isBilingual: 'isBilingual',
      skipImgTrans: 'skipImgTrans',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isBilingual: 'boolean',
      skipImgTrans: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitDocTranslateTaskRequestExtTerminologies extends $dara.Model {
  /**
   * @remarks
   * The source text.
   * 
   * @example
   * Machine learning
   */
  src?: string;
  /**
   * @remarks
   * The translated text after intervention.
   * 
   * @example
   * ML
   */
  tgt?: string;
  static names(): { [key: string]: string } {
    return {
      src: 'src',
      tgt: 'tgt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      src: 'string',
      tgt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitDocTranslateTaskRequestExt extends $dara.Model {
  /**
   * @remarks
   * The translation behavior configuration.
   */
  config?: SubmitDocTranslateTaskRequestExtConfig;
  /**
   * @remarks
   * The domain style prompt, which makes the translation conform to the expression characteristics of a specific domain.
   * 
   * @example
   * This text comes from a rigorous academic paper. Please provide a translation that complies with academic standards.
   */
  domainHint?: string;
  /**
   * @remarks
   * The extension parameter settings (bizUserId: the user ID at the business level, used to distinguish different business users and implement user-isolated glossary intervention without mutual interference. bizType: the business scenario type or identity, used to distinguish different scenarios and implement scenario-isolated glossary intervention without mutual interference).
   * 
   * @example
   * {"bizUserld":"123456","bizType":session"}
   */
  paramMap?: any;
  /**
   * @remarks
   * The translation terminology library.
   */
  terminologies?: SubmitDocTranslateTaskRequestExtTerminologies[];
  /**
   * @remarks
   * The custom pass-through data defined by the user. The translation service does not process the data and returns it as is. This is used for scenarios such as instrumentation.
   * 
   * @example
   * {"traceId":"trace_123456"}
   */
  trackingData?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      domainHint: 'domainHint',
      paramMap: 'paramMap',
      terminologies: 'terminologies',
      trackingData: 'trackingData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: SubmitDocTranslateTaskRequestExtConfig,
      domainHint: 'string',
      paramMap: 'any',
      terminologies: { 'type': 'array', 'itemType': SubmitDocTranslateTaskRequestExtTerminologies },
      trackingData: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    if(Array.isArray(this.terminologies)) {
      $dara.Model.validateArray(this.terminologies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitDocTranslateTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The extended parameters that control the translation feature.
   */
  ext?: SubmitDocTranslateTaskRequestExt;
  /**
   * @remarks
   * The translation format.
   * 
   * @example
   * text
   */
  format?: string;
  /**
   * @remarks
   * The translation model.
   * 
   * This parameter is required.
   * 
   * @example
   * mt-flash
   */
  scene?: string;
  /**
   * @remarks
   * The source language.
   * 
   * This parameter is required.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The target language.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * The URL of the file to be translated.
   * 
   * This parameter is required.
   * 
   * @example
   * https://xxx-hangzhou.aliyuncs.com/docs/tmp/%E6%A0%B7%E4%BE%8B_%E6%97%A0%E5%9B%BE.pdf
   */
  text?: string;
  /**
   * @remarks
   * The ID of the Model Studio workspace used for the current request.
   * 
   * This parameter is required.
   * 
   * @example
   * llm-kqtrcpdee4xm29xc
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      ext: 'ext',
      format: 'format',
      scene: 'scene',
      sourceLanguage: 'sourceLanguage',
      targetLanguage: 'targetLanguage',
      text: 'text',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ext: SubmitDocTranslateTaskRequestExt,
      format: 'string',
      scene: 'string',
      sourceLanguage: 'string',
      targetLanguage: 'string',
      text: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.ext && typeof (this.ext as any).validate === 'function') {
      (this.ext as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

