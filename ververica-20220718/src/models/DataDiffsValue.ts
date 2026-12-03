// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataDiffsValue extends $dara.Model {
  /**
   * @remarks
   * The file path.
   * 
   * @example
   * sql/my_job.sql
   */
  path?: string;
  /**
   * @remarks
   * The diff content.
   * 
   * @example
   * @@ -1 +1 @@
   * -SELECT * FROM source_table
   * +SELECT id, name FROM source_table
   */
  diff?: string;
  /**
   * @remarks
   * The original content.
   * 
   * @example
   * SELECT * FROM source_table
   */
  originalContent?: string;
  /**
   * @remarks
   * The changed content.
   * 
   * @example
   * SELECT id, name FROM source_table
   */
  changedContent?: string;
  static names(): { [key: string]: string } {
    return {
      path: 'path',
      diff: 'diff',
      originalContent: 'originalContent',
      changedContent: 'changedContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
      diff: 'string',
      originalContent: 'string',
      changedContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

