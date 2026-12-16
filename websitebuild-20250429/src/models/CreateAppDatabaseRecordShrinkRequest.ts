// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAppDatabaseRecordShrinkRequest extends $dara.Model {
  bizId?: string;
  clientToken?: string;
  recordShrink?: string;
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      clientToken: 'ClientToken',
      recordShrink: 'Record',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      clientToken: 'string',
      recordShrink: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

