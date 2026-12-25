// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SyncNotifyTargetFromV1Request extends $dara.Model {
  /**
   * @remarks
   * The merge strategy used when synchronizing notification recipients. Valid values:
   * - `MERGE_BY_ID`: Merges by identifier. Webhooks are merged by a combination of identifier and type.
   * - `MERGE_BY_NAME`: Merges by the preceding rules first, and then by name.
   * 
   * Default value: `MERGE_BY_ID`.
   * 
   * @example
   * MERGE_BY_ID
   */
  mergeStrategy?: string;
  static names(): { [key: string]: string } {
    return {
      mergeStrategy: 'mergeStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mergeStrategy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

