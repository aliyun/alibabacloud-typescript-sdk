// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadControlMatchExpressionCondition extends $dara.Model {
  eleId?: string;
  eleItemNo?: string;
  eleName?: string;
  key?: string;
  operate?: string;
  valStr?: string;
  valType?: string;
  static names(): { [key: string]: string } {
    return {
      eleId: 'EleId',
      eleItemNo: 'EleItemNo',
      eleName: 'EleName',
      key: 'Key',
      operate: 'Operate',
      valStr: 'ValStr',
      valType: 'ValType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eleId: 'string',
      eleItemNo: 'string',
      eleName: 'string',
      key: 'string',
      operate: 'string',
      valStr: 'string',
      valType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

