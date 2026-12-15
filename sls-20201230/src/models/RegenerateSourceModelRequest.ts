// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegenerateSourceModelRequest extends $dara.Model {
  /**
   * @remarks
   * The generation language. Valid values: zh_cn and en_us. Default value: zh_cn. This value is not inherited from the creation request and must be specified for each regeneration.
   * 
   * @example
   * zh_cn
   */
  language?: string;
  /**
   * @remarks
   * The list of Logstore names used for modeling. If this parameter is omitted or an empty array is specified, all Logstores in the project are used for modeling.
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

