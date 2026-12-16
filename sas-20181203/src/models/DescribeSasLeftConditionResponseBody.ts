// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasLeftConditionResponseBodyConditionList extends $dara.Model {
  count?: number;
  id?: string;
  name?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      id: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSasLeftConditionResponseBody extends $dara.Model {
  conditionList?: DescribeSasLeftConditionResponseBodyConditionList[];
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      conditionList: 'ConditionList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionList: { 'type': 'array', 'itemType': DescribeSasLeftConditionResponseBodyConditionList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditionList)) {
      $dara.Model.validateArray(this.conditionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

