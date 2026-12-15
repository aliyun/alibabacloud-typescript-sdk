// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TextTranslateRequestExtConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to skip the content moderation check. To skip the check, you must complete the process of disabling content moderation before you call the operation.
   * 
   * @example
   * false
   */
  skipCsiCheck?: boolean;
  static names(): { [key: string]: string } {
    return {
      skipCsiCheck: 'skipCsiCheck',
    };
  }

  static types(): { [key: string]: any } {
    return {
      skipCsiCheck: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TextTranslateRequestExtExamples extends $dara.Model {
  /**
   * @remarks
   * The source text.
   * 
   * @example
   * Hello
   */
  src?: string;
  /**
   * @remarks
   * The target text.
   * 
   * @example
   * hello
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

export class TextTranslateRequestExtTerminologies extends $dara.Model {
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
   * The target text.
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

export class TextTranslateRequestExtTextTransform extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to convert the text to lowercase.
   * 
   * @example
   * false
   */
  toLower?: boolean;
  /**
   * @remarks
   * Specifies whether to capitalize the first letter of each word.
   * 
   * @example
   * false
   */
  toTitle?: boolean;
  /**
   * @remarks
   * Specifies whether to convert the text to uppercase.
   * 
   * @example
   * false
   */
  toUpper?: boolean;
  static names(): { [key: string]: string } {
    return {
      toLower: 'toLower',
      toTitle: 'toTitle',
      toUpper: 'toUpper',
    };
  }

  static types(): { [key: string]: any } {
    return {
      toLower: 'boolean',
      toTitle: 'boolean',
      toUpper: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TextTranslateRequestExt extends $dara.Model {
  /**
   * @remarks
   * The expert agent. Add the agent to the whitelist before use.
   * 
   * @example
   * game
   */
  agent?: string;
  /**
   * @remarks
   * The configuration for translation behavior.
   */
  config?: TextTranslateRequestExtConfig;
  /**
   * @remarks
   * The domain hint.
   * 
   * @example
   * technology
   */
  domainHint?: string;
  /**
   * @remarks
   * The list of translation examples.
   */
  examples?: TextTranslateRequestExtExamples[];
  /**
   * @remarks
   * Specifies whether to enable automatic detection of the source language. If this parameter is set to true, the sourceLanguage parameter does not take effect.
   * 
   * @example
   * false
   */
  langDetect?: boolean;
  /**
   * @remarks
   * The extension parameter settings. bizUserId: the user ID at the business level, which is used to distinguish different business users and implement user-isolated glossary intervention without mutual interference. bizType: the business scenario type or identity, which is used to distinguish different scenarios and implement scenario-isolated glossary intervention without mutual interference.
   * 
   * @example
   * {"bizUserld":"123456","bizType":session"}
   */
  paramMap?: any;
  /**
   * @remarks
   * The prefix configuration.
   * 
   * @example
   * Today\"s weather
   */
  prefix?: string;
  /**
   * @remarks
   * The list of sensitive words.
   */
  sensitives?: string[];
  /**
   * @remarks
   * The translation terminology library.
   */
  terminologies?: TextTranslateRequestExtTerminologies[];
  /**
   * @remarks
   * The text transformation for the translated text.
   */
  textTransform?: TextTranslateRequestExtTextTransform;
  static names(): { [key: string]: string } {
    return {
      agent: 'agent',
      config: 'config',
      domainHint: 'domainHint',
      examples: 'examples',
      langDetect: 'langDetect',
      paramMap: 'paramMap',
      prefix: 'prefix',
      sensitives: 'sensitives',
      terminologies: 'terminologies',
      textTransform: 'textTransform',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agent: 'string',
      config: TextTranslateRequestExtConfig,
      domainHint: 'string',
      examples: { 'type': 'array', 'itemType': TextTranslateRequestExtExamples },
      langDetect: 'boolean',
      paramMap: 'any',
      prefix: 'string',
      sensitives: { 'type': 'array', 'itemType': 'string' },
      terminologies: { 'type': 'array', 'itemType': TextTranslateRequestExtTerminologies },
      textTransform: TextTranslateRequestExtTextTransform,
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    if(Array.isArray(this.examples)) {
      $dara.Model.validateArray(this.examples);
    }
    if(Array.isArray(this.sensitives)) {
      $dara.Model.validateArray(this.sensitives);
    }
    if(Array.isArray(this.terminologies)) {
      $dara.Model.validateArray(this.terminologies);
    }
    if(this.textTransform && typeof (this.textTransform as any).validate === 'function') {
      (this.textTransform as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TextTranslateRequest extends $dara.Model {
  /**
   * @remarks
   * The extended parameters that control translation behavior.
   */
  ext?: TextTranslateRequestExt;
  /**
   * @remarks
   * The text format.
   * 
   * @example
   * text
   */
  format?: string;
  /**
   * @remarks
   * The model type.
   * 
   * @example
   * mt-flash
   */
  scene?: string;
  /**
   * @remarks
   * The source language code.
   * 
   * This parameter is required.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The target language code.
   * 
   * This parameter is required.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * The text to be translated.
   * 
   * This parameter is required.
   * 
   * @example
   * How is the weather today?
   */
  text?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * llm-kqtrcpdee4xm29xx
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
      ext: TextTranslateRequestExt,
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

