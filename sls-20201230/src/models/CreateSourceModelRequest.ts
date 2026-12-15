// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSourceModelRequest extends $dara.Model {
  /**
   * @remarks
   * The language used to generate the model. Valid values: zh_cn (Simplified Chinese) and en_us (English). Default value: zh_cn. This setting is not saved. If you do not specify this parameter when regenerating the model, the value falls back to zh_cn.
   * 
   * @example
   * zh_cn
   */
  language?: string;
  /**
   * @remarks
   * The list of Logstore names involved in the modeling task. If you omit this parameter or pass an empty array, all Logstores in the project are used for modeling.
   */
  logstores?: string[];
  static names(): { [key: string]: string } {
    return {
      language: 'language',
      logstores: 'logstores',
    };
  }

  static types(): { [key: string]: any } {
    return {
      language: 'string',
      logstores: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.logstores)) {
      $dara.Model.validateArray(this.logstores);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

