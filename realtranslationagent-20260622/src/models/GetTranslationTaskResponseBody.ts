// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTranslationTaskResponseBodyDataConfig extends $dara.Model {
  /**
   * @remarks
   * The confidentiality level. Valid values:
   * - public: Standard confidentiality.
   * 
   * @example
   * public
   */
  securityLevel?: string;
  /**
   * @remarks
   * The source language of the file.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The translation style. This setting takes effect only when the translated file is a PPT file. Valid values:
   * - normal: Standard. Complete original information is preserved.
   * - minimal: Minimalist. Information is more concise and the layout is more visually appealing.
   * 
   * @example
   * minimal
   */
  style?: string;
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
   * The translation template. Valid values:
   * - common: General.
   * 
   * @example
   * common
   */
  template?: string;
  static names(): { [key: string]: string } {
    return {
      securityLevel: 'SecurityLevel',
      sourceLanguage: 'SourceLanguage',
      style: 'Style',
      targetLanguage: 'TargetLanguage',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityLevel: 'string',
      sourceLanguage: 'string',
      style: 'string',
      targetLanguage: 'string',
      template: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTranslationTaskResponseBodyDataExtractedTerms extends $dara.Model {
  /**
   * @remarks
   * The source term.
   * 
   * @example
   * puppy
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

export class GetTranslationTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The request ID of the agent platform for document body translation. This field is empty if the ID is not obtained. This ID is different from the RequestId of the current query.
   * 
   * @example
   * mq-408cc8807278e81cdfab3940af825d03ecc33aa2d9d35d95f57bac406587
   */
  agentRequestId?: string;
  /**
   * @remarks
   * The session ID of the agent used for document body translation. This field is empty if the ID is not obtained.
   * 
   * @example
   * word-62199-1797410206185
   */
  agentSessionId?: string;
  /**
   * @remarks
   * The trace ID of the agent platform for document body translation. This field is empty if the ID is not obtained.
   * 
   * @example
   * cc8e9885-a08c-393a-b9cf-eea9a37a0f74
   */
  agentTraceId?: string;
  /**
   * @remarks
   * The ID of the original translation task. This field is returned when a translation task is resubmitted.
   * 
   * @example
   * f9c35b0453b
   */
  baseTaskId?: string;
  /**
   * @remarks
   * The translation configuration.
   */
  config?: GetTranslationTaskResponseBodyDataConfig;
  /**
   * @remarks
   * The number of credits consumed by the task.
   * 
   * @example
   * 2.5510
   */
  costCredits?: number;
  /**
   * @remarks
   * The time consumed, in milliseconds.
   * 
   * @example
   * 43
   */
  costTime?: number;
  creditsDeducted?: boolean;
  /**
   * @remarks
   * The error message returned when the task fails.
   * 
   * @example
   * error
   */
  errorMessage?: string;
  /**
   * @remarks
   * The estimated number of credits to be consumed.
   * 
   * @example
   * 2.5510
   */
  estimatedCostCredits?: number;
  /**
   * @remarks
   * The estimated translation time, in **seconds**.
   * 
   * @example
   * 40000
   */
  estimatedTime?: number;
  /**
   * @remarks
   * The terms used in the task.
   */
  extractedTerms?: GetTranslationTaskResponseBodyDataExtractedTerms[];
  /**
   * @remarks
   * The parsed file format.
   * 
   * @example
   * PPTX
   */
  fileFormat?: string;
  /**
   * @remarks
   * The name of the file.
   * 
   * @example
   * translated_a_file.pptx
   */
  fileName?: string;
  /**
   * @remarks
   * The time when the task was completed. The value is a 13-digit timestamp.
   * 
   * @example
   * 1774147442
   */
  finishedAt?: string;
  /**
   * @remarks
   * The languages that support font modification and their corresponding font lists. The key of the map indicates the language. Currently, the supported languages are English, French, Indonesian, and Japanese.
   * 
   * @example
   * {
   *     "default": [
   *         "Arial",
   *         "Calibri",
   *         "Times New Roman"
   *     ],
   *     "ja": [
   *         "MS Mincho",
   *         "Yu Mincho",
   *         "Meiryo"
   *     ],
   *     "en": [
   *         "Times New Roman",
   *         "Calibri",
   *         "Arial"
   *     ],
   *     "id": [
   *         "Arial",
   *         "Calibri",
   *         "Times New Roman"
   *     ],
   *     "fr": [
   *         "Calibri",
   *         "Arial",
   *         "Marianne"
   *     ]
   * }
   */
  fonts?: { [key: string]: string[] };
  fullPreviewAllowed?: boolean;
  /**
   * @remarks
   * The ID of the organization to which the task belongs.
   * 
   * @example
   * org_e5b74*****9c94209
   */
  orgId?: string;
  /**
   * @remarks
   * The URL of the source file.
   * 
   * @example
   * translated_a_file.pptx
   */
  originalFileName?: string;
  /**
   * @remarks
   * The page count of the uploaded file.
   * 
   * @example
   * 0
   */
  pageCount?: number;
  /**
   * @remarks
   * The progress of the task, represented as a percentage.
   * 
   * @example
   * 90
   */
  progress?: number;
  /**
   * @remarks
   * The status of the task.
   * 
   * @example
   * PROCESSING
   */
  status?: string;
  /**
   * @remarks
   * The ID of the translation task.
   * 
   * @example
   * f9c35b0453b
   */
  taskId?: string;
  /**
   * @remarks
   * The type of the task. Valid values:
   * - DOCUMENT: Document.
   * 
   * @example
   * DOCUMENT
   */
  taskType?: string;
  /**
   * @remarks
   * The word count of the uploaded document.
   * 
   * @example
   * 1600
   */
  wordCount?: number;
  /**
   * @remarks
   * The ID of the workspace to which the task belongs.
   * 
   * @example
   * c2b898f******c985c
   */
  workSpaceId?: string;
  static names(): { [key: string]: string } {
    return {
      agentRequestId: 'AgentRequestId',
      agentSessionId: 'AgentSessionId',
      agentTraceId: 'AgentTraceId',
      baseTaskId: 'BaseTaskId',
      config: 'Config',
      costCredits: 'CostCredits',
      costTime: 'CostTime',
      creditsDeducted: 'CreditsDeducted',
      errorMessage: 'ErrorMessage',
      estimatedCostCredits: 'EstimatedCostCredits',
      estimatedTime: 'EstimatedTime',
      extractedTerms: 'ExtractedTerms',
      fileFormat: 'FileFormat',
      fileName: 'FileName',
      finishedAt: 'FinishedAt',
      fonts: 'Fonts',
      fullPreviewAllowed: 'FullPreviewAllowed',
      orgId: 'OrgId',
      originalFileName: 'OriginalFileName',
      pageCount: 'PageCount',
      progress: 'Progress',
      status: 'Status',
      taskId: 'TaskId',
      taskType: 'TaskType',
      wordCount: 'WordCount',
      workSpaceId: 'WorkSpaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentRequestId: 'string',
      agentSessionId: 'string',
      agentTraceId: 'string',
      baseTaskId: 'string',
      config: GetTranslationTaskResponseBodyDataConfig,
      costCredits: 'number',
      costTime: 'number',
      creditsDeducted: 'boolean',
      errorMessage: 'string',
      estimatedCostCredits: 'number',
      estimatedTime: 'number',
      extractedTerms: { 'type': 'array', 'itemType': GetTranslationTaskResponseBodyDataExtractedTerms },
      fileFormat: 'string',
      fileName: 'string',
      finishedAt: 'string',
      fonts: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'string' } },
      fullPreviewAllowed: 'boolean',
      orgId: 'string',
      originalFileName: 'string',
      pageCount: 'number',
      progress: 'number',
      status: 'string',
      taskId: 'string',
      taskType: 'string',
      wordCount: 'number',
      workSpaceId: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    if(Array.isArray(this.extractedTerms)) {
      $dara.Model.validateArray(this.extractedTerms);
    }
    if(this.fonts) {
      $dara.Model.validateMap(this.fonts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTranslationTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * success
   */
  code?: string;
  /**
   * @remarks
   * The business data.
   */
  data?: GetTranslationTaskResponseBodyData;
  /**
   * @remarks
   * The return message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EDD51FD8-93E0-5161-BCA6-38A8393F26D9
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetTranslationTaskResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

