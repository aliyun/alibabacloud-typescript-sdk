// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveCodeCommonUseLogResponseBody extends $dara.Model {
  code?: string;
  data?: boolean;
  msg?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      msg: 'msg',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'boolean',
      msg: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

