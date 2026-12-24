// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunDecisionModelShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The model input. Specify a JSON object that contains the shared context `state` and the question set `questions`. You can submit 1 to 16 questions at a time. The example in the table only determines the refund status. For the combined usage of the three question types, refer to the supplementary description of request parameters below.
   * 
   * This parameter is required.
   * 
   * @example
   * {"state":"Agent: I have processed your refund, and the funds have been credited to your account.","questions":{"refund":{"type":"choice","instructions":"Has the agent completed the refund?","criteria":{"Refunded":"The refund has been credited to the account.","Not refunded":"The refund has not been completed."}}}}
   */
  inputShrink?: string;
  /**
   * @remarks
   * The decision model specification. Explicitly specify `JEV_PLUS` or `JEV_TURBO` in the request.
   * 
   * @example
   * JEV_PLUS
   */
  modelCode?: string;
  static names(): { [key: string]: string } {
    return {
      inputShrink: 'Input',
      modelCode: 'ModelCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputShrink: 'string',
      modelCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

