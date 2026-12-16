// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAppDatabaseRecordRequest extends $dara.Model {
  bizId?: string;
  clientToken?: string;
  record?: { [key: string]: any };
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      clientToken: 'ClientToken',
      record: 'Record',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      clientToken: 'string',
      record: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      table: 'string',
    };
  }

  validate() {
    if(this.record) {
      $dara.Model.validateMap(this.record);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

