// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetExtensionRequest extends $dara.Model {
  /**
   * @remarks
   * The unique code of the extension. You can obtain the code of a custom extension from PagingInfo.Extensions returned by ListExtensions.
   * 
   * This parameter is required.
   * 
   * @example
   * a12bc3456789426e9f013ab456789def
   */
  extensionCode?: string;
  static names(): { [key: string]: string } {
    return {
      extensionCode: 'ExtensionCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extensionCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

