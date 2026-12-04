// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSchemaRequest extends $dara.Model {
  /**
   * @remarks
   * The comment for the schema.
   * 
   * @example
   * Used to organize sample data
   */
  comment?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

