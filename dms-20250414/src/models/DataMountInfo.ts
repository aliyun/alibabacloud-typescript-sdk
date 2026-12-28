// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataMountInfo extends $dara.Model {
  /**
   * @remarks
   * The directory where data is mounted. The actual mount directory is prefixed with /Workspace/data/.
   * 
   * @example
   * image
   */
  mountFolderName?: string;
  /**
   * @remarks
   * The OSS bucket.
   * 
   * @example
   * test-bucket
   */
  ossBucket?: string;
  /**
   * @remarks
   * The path prefix. The root directory is queried by default.
   * 
   * @example
   * /prod
   */
  prefix?: string;
  /**
   * @remarks
   * Specifies whether the data volume is read-only.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  readOnly?: boolean;
  static names(): { [key: string]: string } {
    return {
      mountFolderName: 'MountFolderName',
      ossBucket: 'OssBucket',
      prefix: 'Prefix',
      readOnly: 'ReadOnly',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mountFolderName: 'string',
      ossBucket: 'string',
      prefix: 'string',
      readOnly: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

