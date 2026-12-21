// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExtractTextWatermarkResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the request is successful. The value OK is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The decision code. A value of 100 indicates that a watermark with the specified key is detected. A value of 10 indicates insufficient evidence to draw a conclusion.
   * 
   * @example
   * 100
   */
  decisionCode?: number;
  /**
   * @remarks
   * Indicates whether a watermark is detected.
   * 
   * @example
   * true
   */
  detected?: boolean;
  /**
   * @remarks
   * The extraction algorithm version.
   * 
   * @example
   * 0.12.0
   */
  extractionVersion?: string;
  /**
   * @remarks
   * The HTTP status code. A value of 200 is returned if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: string;
  /**
   * @remarks
   * The request-level description or error cause. For extraction operations, this is the decision description when the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The probability of a possible watermark. This parameter is returned only when the decision code is 10.
   * 
   * @example
   * 0.42
   */
  possibleWatermarkProbability?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * The decision scope.
   * 
   * @example
   * whole
   */
  scope?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The algorithm warnings.
   * 
   * @example
   * ["Some content is inconsistent with the watermark and may have been modified."]
   */
  warnings?: string[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      decisionCode: 'DecisionCode',
      detected: 'Detected',
      extractionVersion: 'ExtractionVersion',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      possibleWatermarkProbability: 'PossibleWatermarkProbability',
      requestId: 'RequestId',
      scope: 'Scope',
      success: 'Success',
      warnings: 'Warnings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      decisionCode: 'number',
      detected: 'boolean',
      extractionVersion: 'string',
      httpStatusCode: 'string',
      message: 'string',
      possibleWatermarkProbability: 'number',
      requestId: 'string',
      scope: 'string',
      success: 'boolean',
      warnings: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.warnings)) {
      $dara.Model.validateArray(this.warnings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

