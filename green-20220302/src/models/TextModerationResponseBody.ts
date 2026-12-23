// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TextModerationResponseBodyDataExtLlmContent extends $dara.Model {
  /**
   * @remarks
   * The output content.
   * 
   * @example
   * Normal. No risky content in the text
   */
  outputText?: string;
  static names(): { [key: string]: string } {
    return {
      outputText: 'outputText',
    };
  }

  static types(): { [key: string]: any } {
    return {
      outputText: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TextModerationResponseBodyDataExt extends $dara.Model {
  /**
   * @remarks
   * The output content of the large language model.
   */
  llmContent?: TextModerationResponseBodyDataExtLlmContent;
  static names(): { [key: string]: string } {
    return {
      llmContent: 'llmContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      llmContent: TextModerationResponseBodyDataExtLlmContent,
    };
  }

  validate() {
    if(this.llmContent && typeof (this.llmContent as any).validate === 'function') {
      (this.llmContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TextModerationResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The account ID passed in the request parameters by the customer.
   * 
   * @example
   * 123456
   */
  accountId?: string;
  /**
   * @remarks
   * The data ID of the moderated object.
   * > If the dataId parameter is passed in the request parameters, the corresponding data ID is returned here.
   * 
   * @example
   * text1234
   */
  dataId?: string;
  /**
   * @remarks
   * The label description.
   * 
   * @example
   * Suspected advertising content
   */
  descriptions?: string;
  /**
   * @remarks
   * The device ID passed in the request parameters by the customer.
   * 
   * @example
   * device-demo-001
   */
  deviceId?: string;
  /**
   * @remarks
   * The auxiliary reference information for the text.
   */
  ext?: TextModerationResponseBodyDataExt;
  /**
   * @remarks
   * The labels. Multiple labels are separated by commas (,). Valid values:
   * - ad: advertising
   * - profanity: abuse
   * - contraband: contraband
   * - sexual_content: pornography
   * - violence: violence and terrorism
   * - nonsense: spamming
   * - spam: spam
   * - negative_content: negative scenario
   * - cyberbullying: cyberbullying
   * - C_customized: custom library hit
   * 
   * @example
   * porn
   */
  labels?: string;
  /**
   * @remarks
   * The ID of the manual moderation task.
   * 
   * @example
   * xxxxx-xxxxx
   */
  manualTaskId?: string;
  /**
   * @remarks
   * The JSON string for cause location. The string contains the following fields:
   * 1. riskTips: the fine-grained labels
   * 2. riskWords: the hit risk words
   * 3. adNums: the hit advertising accounts
   * 4. customizedWords: the hit custom words
   * 5. customizedLibs: the names of the hit custom word libraries
   * 6. riskLevel: the risk level, which is returned based on the risk level recommended by the system. Valid values:
   * - high: high risk
   * - medium: medium risk
   * - low: low risk
   * 
   * @example
   * {"riskLevel":"high","riskTips":"Pornography_Vulgar words","riskWords":"Pornographic services"}
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      dataId: 'dataId',
      descriptions: 'descriptions',
      deviceId: 'deviceId',
      ext: 'ext',
      labels: 'labels',
      manualTaskId: 'manualTaskId',
      reason: 'reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      dataId: 'string',
      descriptions: 'string',
      deviceId: 'string',
      ext: TextModerationResponseBodyDataExt,
      labels: 'string',
      manualTaskId: 'string',
      reason: 'string',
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

export class TextModerationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The moderation result data.
   */
  data?: TextModerationResponseBodyData;
  /**
   * @remarks
   * The response message of the request.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * AAAAAA-BBBB-CCCCC-DDDD-EEEEEEEE****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: TextModerationResponseBodyData,
      message: 'string',
      requestId: 'string',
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

