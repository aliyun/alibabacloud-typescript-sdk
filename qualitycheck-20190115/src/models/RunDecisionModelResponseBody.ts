// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunDecisionModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The call result code. Returns the string `200` if the call is successful, or the corresponding error code if the call fails.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The structured results returned by the model. `model` indicates the model actually used, and `answers` stores the answers by question ID. For example, you can retrieve the refund status from `Data.answers.refund.choice`. `usage` indicates the token usage for the entire call, and `latency_ms` indicates the model processing duration in milliseconds.
   * 
   * @example
   * {"model":"lingque-decision-model-pro","request_id":"example-model-request-id","answers":{"refund":{"type":"choice","choice":"Refunded","confidence":0.98,"probabilities":{"Refunded":0.98,"Not refunded":0.02}}},"usage":{"input_tokens":82,"output_tokens":49},"latency_ms":90}
   */
  data?: any;
  /**
   * @remarks
   * The call result message. Returns `successful` if the call is successful, or the error details if the call fails.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID of the API call. Provide this value when troubleshooting call issues. `Data.request_id` is the model request ID.
   * 
   * @example
   * 63E8B702-7E3A-4E20-87F5-9091AD8C12B6
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. `true` indicates success, and `false` indicates failure.
   * 
   * @example
   * true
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
      data: 'any',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

