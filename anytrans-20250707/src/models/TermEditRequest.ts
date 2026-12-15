// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TermEditRequestExtTerms extends $dara.Model {
  /**
   * @remarks
   * The source text.
   * 
   * This parameter is required.
   * 
   * @example
   * large model
   */
  src?: string;
  /**
   * @remarks
   * The ID of the intervention term.
   * 
   * @example
   * 92669964
   */
  termId?: string;
  /**
   * @remarks
   * The translated text after intervention.
   * 
   * This parameter is required.
   * 
   * @example
   * LLM
   */
  tgt?: string;
  static names(): { [key: string]: string } {
    return {
      src: 'src',
      termId: 'termId',
      tgt: 'tgt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      src: 'string',
      termId: 'string',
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

export class TermEditRequestExt extends $dara.Model {
  /**
   * @remarks
   * The extension parameter settings. bizUserId: the user ID at the business level, used to distinguish different business users and implement user-isolated glossary intervention without mutual interference. bizType: the business scenario type or identity, used to distinguish different scenarios and implement scenario-isolated glossary intervention without mutual interference.
   * 
   * @example
   * {"bizUserld":"123456","bizType":session"}
   */
  paramMap?: any;
  /**
   * @remarks
   * The list of intervention terms.
   * 
   * This parameter is required.
   */
  terms?: TermEditRequestExtTerms[];
  static names(): { [key: string]: string } {
    return {
      paramMap: 'paramMap',
      terms: 'terms',
    };
  }

  static types(): { [key: string]: any } {
    return {
      paramMap: 'any',
      terms: { 'type': 'array', 'itemType': TermEditRequestExtTerms },
    };
  }

  validate() {
    if(Array.isArray(this.terms)) {
      $dara.Model.validateArray(this.terms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TermEditRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type.
   * 
   * This parameter is required.
   * 
   * @example
   * ADD
   */
  action?: string;
  /**
   * @remarks
   * The extended parameters.
   * 
   * This parameter is required.
   */
  ext?: TermEditRequestExt;
  /**
   * @remarks
   * The model type.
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
   * en
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The target language.
   * 
   * This parameter is required.
   * 
   * @example
   * zh
   */
  targetLanguage?: string;
  /**
   * @remarks
   * The ID of the Model Studio workspace used for the current request.
   * 
   * This parameter is required.
   * 
   * @example
   * llm-kqtrcpdee4xm29xx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      ext: 'ext',
      scene: 'scene',
      sourceLanguage: 'sourceLanguage',
      targetLanguage: 'targetLanguage',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      ext: TermEditRequestExt,
      scene: 'string',
      sourceLanguage: 'string',
      targetLanguage: 'string',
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

