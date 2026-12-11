// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteBackupClientResourceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of client IDs. You can specify up to 100 client IDs. The actual data type of this parameter is a list of strings. Specify the value in JSON array format, such as ["c-xxx1","c-xxx2"]. If you specify the value in object format, a BadRequest error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * [\"c-********\"]
   * 
   * @deprecated
   */
  clientIdsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      clientIdsShrink: 'ClientIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIdsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

