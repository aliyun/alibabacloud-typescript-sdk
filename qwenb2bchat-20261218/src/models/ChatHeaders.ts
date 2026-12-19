// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * 可选。完整 JSON 使用 application/json，流式响应使用 text/event-stream。建议同时显式填写 params.responseStreaming。
   * 
   * @example
   * application/json
   */
  accept?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      accept: 'Accept',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      accept: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

