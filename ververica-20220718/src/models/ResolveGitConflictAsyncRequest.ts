// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Conflict } from "./Conflict";


export class ResolveGitConflictAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The list of conflicting files. The list must include the resolved file content.
   * 
   * This parameter is required.
   */
  conflicts?: Conflict[];
  /**
   * @remarks
   * The latest commit ID returned in the pull result.
   * 
   * This parameter is required.
   * 
   * @example
   * a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8****
   */
  latestCommitId?: string;
  static names(): { [key: string]: string } {
    return {
      conflicts: 'conflicts',
      latestCommitId: 'latestCommitId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflicts: { 'type': 'array', 'itemType': Conflict },
      latestCommitId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

