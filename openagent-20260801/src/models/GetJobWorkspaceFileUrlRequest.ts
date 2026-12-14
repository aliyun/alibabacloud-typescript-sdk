// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobWorkspaceFileUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The relative path of the artifact file to be downloaded in the workspace.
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

