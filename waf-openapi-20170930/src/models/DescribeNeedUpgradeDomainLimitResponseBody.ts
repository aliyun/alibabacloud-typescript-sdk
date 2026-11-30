// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNeedUpgradeDomainLimitResponseBody extends $dara.Model {
  needUpgrade?: boolean;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      needUpgrade: 'NeedUpgrade',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      needUpgrade: 'boolean',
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

