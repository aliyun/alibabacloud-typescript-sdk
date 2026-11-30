// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultiModalGuardResponseBodyDataDetailResult extends $dara.Model {
  /**
   * @remarks
   * The confidence score, ranging from 0 to 100, rounded to two decimal places.
   * 
   * @example
   * 100
   */
  confidence?: number;
  /**
   * @remarks
   * The label description.
   * 
   * @example
   * Suspected prohibited behavior
   */
  description?: string;
  /**
   * @remarks
   * The extended information of the detection results.
   * 
   * @example
   * {}
   */
  ext?: any;
  /**
   * @remarks
   * The label.
   * 
   * @example
   * contraband_act
   */
  label?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * - high: High risk. If a custom dictionary is hit, the risk level defaults to high.
   * - medium: Medium risk.
   * - low: Low risk.
   * - none: No risk detected.
   * 
   * @example
   * none
   */
  level?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      description: 'Description',
      ext: 'Ext',
      label: 'Label',
      level: 'Level',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      description: 'string',
      ext: 'any',
      label: 'string',
      level: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MultiModalGuardResponseBodyDataDetail extends $dara.Model {
  /**
   * @remarks
   * The risk level. Valid values:
   * - high: High risk. If a custom dictionary is hit, the risk level defaults to high.
   * - medium: Medium risk.
   * - low: Low risk.
   * - none: No risk detected.
   * 
   * @example
   * none
   */
  level?: string;
  /**
   * @remarks
   * The detection results.
   */
  result?: MultiModalGuardResponseBodyDataDetailResult[];
  /**
   * @remarks
   * The moderation suggestion. Valid values:
   * 
   * - block: Block the content.
   * - pass: Allow the content.
   * - watch: Monitor the content.
   * - mask: Mask the content.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The detection type. Valid values:
   * - contentModeration: content compliance detection.
   * - promptAttack: prompt attack detection.
   * - sensitiveData: sensitive content detection.
   * - modelHallucination: model hallucination.
   * - maliciousFile: malicious file detection.
   * - maliciousUrl: malicious URL detection.
   * - waterMark: digital watermark identifier.
   * - customLabel: custom detection agent.
   * 
   * @example
   * contentModeration
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      level: 'Level',
      result: 'Result',
      suggestion: 'Suggestion',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      level: 'string',
      result: { 'type': 'array', 'itemType': MultiModalGuardResponseBodyDataDetailResult },
      suggestion: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MultiModalGuardResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The data ID of the detected object.
   * 
   * @example
   * data1234
   */
  dataId?: string;
  /**
   * @remarks
   * The detection details.
   */
  detail?: MultiModalGuardResponseBodyDataDetail[];
  /**
   * @remarks
   * The moderation suggestion. Valid values:
   * 
   * - block: Block the content.
   * - pass: Allow the content.
   * - watch: Monitor the content.
   * - mask: Mask the content.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  static names(): { [key: string]: string } {
    return {
      dataId: 'DataId',
      detail: 'Detail',
      suggestion: 'Suggestion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataId: 'string',
      detail: { 'type': 'array', 'itemType': MultiModalGuardResponseBodyDataDetail },
      suggestion: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.detail)) {
      $dara.Model.validateArray(this.detail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MultiModalGuardResponseBody extends $dara.Model {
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
   * The returned data.
   */
  data?: MultiModalGuardResponseBodyData;
  /**
   * @remarks
   * The error message.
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
      data: MultiModalGuardResponseBodyData,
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

