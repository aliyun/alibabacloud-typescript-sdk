// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableProjectExtensionRequest extends $dara.Model {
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
  /**
   * @remarks
   * The ID of the target workspace. The value must be a positive integer. You can view the ID in the workspace list of the DataWorks console.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      extensionCode: 'ExtensionCode',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extensionCode: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

