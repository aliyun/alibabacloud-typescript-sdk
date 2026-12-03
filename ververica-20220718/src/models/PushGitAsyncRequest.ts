// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PushGitAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The commit message.
   * 
   * This parameter is required.
   * 
   * @example
   * Update job SQL script
   */
  commitMessage?: string;
  static names(): { [key: string]: string } {
    return {
      commitMessage: 'commitMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

