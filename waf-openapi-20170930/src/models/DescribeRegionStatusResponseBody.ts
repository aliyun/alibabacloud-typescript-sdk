// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionStatusResponseBody extends $dara.Model {
  inDebt?: number;
  payType?: number;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      inDebt: 'InDebt',
      payType: 'PayType',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inDebt: 'number',
      payType: 'number',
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

