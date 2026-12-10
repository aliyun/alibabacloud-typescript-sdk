// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BackupAndroidInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The list of instance IDs.
   * 
   * This parameter is required.
   */
  androidInstanceIdList?: string[];
  /**
   * @remarks
   * The name of the backup file.
   * 
   * @example
   * abc
   */
  backupFileName?: string;
  /**
   * @remarks
   * The upload URL of the backup file.
   * 
   * This parameter is required.
   */
  backupFilePath?: string;
  /**
   * @remarks
   * The full instance backup mode. This parameter is optional and specifies the backup method used for the full instance backup. Different methods have different instance version requirements. PARTIAL_FILE (default): if not specified, the system selects the method based on existing policies. FULL_FILE: full instance backup, which requires an image version later than 26.04 and Android 12, 14, or 17. FILE_SYSTEM: block-level file system image backup, which fully retains file system data to resolve application compatibility issues and requires an image version of 26.09 or later and Android 12 or 14. If the corresponding version requirements are not met, the default method is used. This parameter takes effect only for full instance backups of VM instances.
   * 
   * @example
   * PARTIAL_FILE
   */
  backupType?: string;
  /**
   * @remarks
   * The description of the full instance backup.
   * 
   * @example
   * this is a backup android instance
   */
  description?: string;
  /**
   * @remarks
   * The list of excluded application package names for full instance backup. Matched applications skip APK collection while user data is backed up as usual. If this parameter is not specified, no applications are excluded.
   */
  excludeAppList?: string[];
  /**
   * @remarks
   * The backup region.
   * 
   * This parameter is required.
   * 
   * @example
   * oss-cn-hangzhou-internal.aliyuncs.com
   */
  uploadEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      androidInstanceIdList: 'AndroidInstanceIdList',
      backupFileName: 'BackupFileName',
      backupFilePath: 'BackupFilePath',
      backupType: 'BackupType',
      description: 'Description',
      excludeAppList: 'ExcludeAppList',
      uploadEndpoint: 'UploadEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      androidInstanceIdList: { 'type': 'array', 'itemType': 'string' },
      backupFileName: 'string',
      backupFilePath: 'string',
      backupType: 'string',
      description: 'string',
      excludeAppList: { 'type': 'array', 'itemType': 'string' },
      uploadEndpoint: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.androidInstanceIdList)) {
      $dara.Model.validateArray(this.androidInstanceIdList);
    }
    if(Array.isArray(this.excludeAppList)) {
      $dara.Model.validateArray(this.excludeAppList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

