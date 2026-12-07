// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTraceQueryByMsgKeyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the query task. You must call the [OnsTraceGetResult](https://help.aliyun.com/document_detail/59832.html) operation with this task ID to obtain the detailed results.
   * 
   * @example
   * 272967562652883649157096685****
   */
  queryId?: string;
  /**
   * @remarks
   * The ID of the request. This is a common parameter. Each request has a unique ID that you can use to troubleshoot and locate issues.
   * 
   * @example
   * F8654231-122A-4DBD-801F-38E35538****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      queryId: 'QueryId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      queryId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

