// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasLeftConditionRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  conditionType?: string;
  filterConditions?: string;
  lang?: string;
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      conditionType: 'ConditionType',
      filterConditions: 'FilterConditions',
      lang: 'Lang',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionType: 'string',
      filterConditions: 'string',
      lang: 'string',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

