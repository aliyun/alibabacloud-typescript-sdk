// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to force delete the project. If this parameter is set to true, the project bypasses the recycle bin and is permanently deleted, skipping the revoke process.
   * 
   * @example
   * true
   */
  forceDelete?: boolean;
  /**
   * @remarks
   * Specifies whether to move the project to the recycle bin.
   */
  moveToRecycleBin?: boolean;
  static names(): { [key: string]: string } {
    return {
      forceDelete: 'forceDelete',
      moveToRecycleBin: 'moveToRecycleBin',
    };
  }

  static types(): { [key: string]: any } {
    return {
      forceDelete: 'boolean',
      moveToRecycleBin: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

