// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkspaceFileUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The relative path of the file to download in the workspace. This value is obtained from the files[].path field returned by the file list API operation.
   * 
   * This parameter is required.
   * 
   * @example
   * output/report.md
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      path: 'path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

