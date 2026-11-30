// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMultimodalModerationResultRequest extends $dara.Model {
  /**
   * @remarks
   * The Data.ReqId field returned by the MultimodalAsyncModeration operation. This parameter is required. If you do not specify this parameter, the operation returns an HTTP 400 error with the message "parameter is null(reqId)".
   * 
   * @example
   * AAAAA-BBBBB-AIXI-1314-CCCCC
   */
  reqId?: string;
  static names(): { [key: string]: string } {
    return {
      reqId: 'ReqId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reqId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

