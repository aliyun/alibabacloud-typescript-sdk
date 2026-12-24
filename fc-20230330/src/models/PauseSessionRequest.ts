// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PauseSessionRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to save only the file system.
   * 
   * @example
   * true
   */
  fileSystemOnly?: string;
  /**
   * @remarks
   * The alias or version of the function associated with the session ID to be saved.
   * 
   * @example
   * aliasName1
   */
  qualifier?: string;
  static names(): { [key: string]: string } {
    return {
      fileSystemOnly: 'fileSystemOnly',
      qualifier: 'qualifier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSystemOnly: 'string',
      qualifier: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

