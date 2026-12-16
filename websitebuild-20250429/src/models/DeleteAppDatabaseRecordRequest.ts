// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAppDatabaseRecordRequest extends $dara.Model {
  bizId?: string;
  checkReferences?: boolean;
  expectedRevision?: number;
  id?: string;
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      checkReferences: 'CheckReferences',
      expectedRevision: 'ExpectedRevision',
      id: 'Id',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      checkReferences: 'boolean',
      expectedRevision: 'number',
      id: 'string',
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

