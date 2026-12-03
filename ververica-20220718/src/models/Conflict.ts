// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Conflict extends $dara.Model {
  /**
   * @remarks
   * The content of the conflict file.
   * 
   * @example
   * SELECT id, name FROM source_table
   */
  conflictContent?: string;
  /**
   * @remarks
   * The path of the conflict file.
   * 
   * @example
   * sql/my_job.sql
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      conflictContent: 'conflictContent',
      path: 'path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflictContent: 'string',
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

