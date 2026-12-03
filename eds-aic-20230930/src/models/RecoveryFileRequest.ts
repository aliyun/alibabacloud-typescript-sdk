// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RecoveryFileRequestCustomScripts extends $dara.Model {
  /**
   * @remarks
   * The name of the user OSS bucket.
   * 
   * @example
   * my-bucket
   */
  ossBucket?: string;
  /**
   * @remarks
   * The internal endpoint of the user OSS. The endpoint must end with -internal.aliyuncs.com.
   * 
   * @example
   * oss-cn-hangzhou-internal.aliyuncs.com
   */
  ossEndpoint?: string;
  /**
   * @remarks
   * The object key of the user OSS, which is the path of the script in the bucket.
   * 
   * @example
   * script/recover.sh
   */
  ossObjectKey?: string;
  /**
   * @remarks
   * The region of the user OSS bucket. The region must be the same as the region of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  ossRegion?: string;
  /**
   * @remarks
   * The list of instance IDs bound to the script. This parameter is optional. The IDs must be a subset of AndroidInstanceIdList. If this parameter is not specified, the script serves as the fallback script for all instances in the current task. You can specify up to 100 instance IDs.
   * 
   * @example
   * ["acp-0n4k52uiyon472rq0"]
   */
  testInstanceIds?: string[];
  static names(): { [key: string]: string } {
    return {
      ossBucket: 'OssBucket',
      ossEndpoint: 'OssEndpoint',
      ossObjectKey: 'OssObjectKey',
      ossRegion: 'OssRegion',
      testInstanceIds: 'TestInstanceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ossBucket: 'string',
      ossEndpoint: 'string',
      ossObjectKey: 'string',
      ossRegion: 'string',
      testInstanceIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.testInstanceIds)) {
      $dara.Model.validateArray(this.testInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RecoveryFileRequest extends $dara.Model {
  /**
   * @remarks
   * The list of instance IDs.
   * 
   * This parameter is required.
   */
  androidInstanceIdList?: string[];
  /**
   * @remarks
   * Specifies whether to perform a full-device backup.
   * 
   * @example
   * false
   */
  backupAll?: boolean;
  /**
   * @remarks
   * The ID of the backup file.
   * 
   * @example
   * bf-azhps4rdyi2th****
   */
  backupFileId?: string;
  /**
   * @remarks
   * The OSS address where the backup file is uploaded.
   * <notice>Call the DescribeBuckets operation to obtain the bucket name, and select ossObjectList to obtain the key. The key is the path of the backup file. Concatenate them into the format "oss://${bucketName}/${key}".</notice>
   */
  backupFilePath?: string;
  /**
   * @remarks
   * The custom restoration scripts. This parameter is optional. If this parameter is not specified, all instances use the built-in scripts of the platform, and the behavior remains exactly the same as before. Each item represents a script. If TestInstanceIds is specified, only the instances in the list use the script, which must be a subset of AndroidInstanceIdList. If TestInstanceIds is not specified, the script serves as the fallback script for all instances in the current task. A task can have at most one item without TestInstanceIds. The maximum array size is 11.
   * 
   * @example
   * [{"OssBucket":"my-bucket","OssObjectKey":"script/recover.sh","OssEndpoint":"oss-cn-hangzhou-internal.aliyuncs.com","OssRegion":"cn-hangzhou"}]
   */
  customScripts?: RecoveryFileRequestCustomScripts[];
  /**
   * @remarks
   * The list of excluded app package names for full-device restoration. Matched apps are not uninstalled and their APKs are not installed (compatible with legacy backups containing APKs), and only user data is replaced. Empty shells must be installed by the customer by running the pm install command. If this parameter is not specified, no apps are excluded.
   */
  excludeAppList?: string[];
  /**
   * @remarks
   * The domain name of the backup address.
   * <notice>Call the DescribeBuckets operation to obtain the bucket. If the cloud phone and the bucket are in the same region, obtain the IntranetEndpoint field. If they are in different regions, obtain the ExtranetEndpoint field.</notice>
   * 
   * @example
   * oss-cn-hangzhou-internal.aliyuncs.com
   */
  uploadEndpoint?: string;
  /**
   * @remarks
   * The backup type.
   * 
   * @example
   * OSS
   */
  uploadType?: string;
  static names(): { [key: string]: string } {
    return {
      androidInstanceIdList: 'AndroidInstanceIdList',
      backupAll: 'BackupAll',
      backupFileId: 'BackupFileId',
      backupFilePath: 'BackupFilePath',
      customScripts: 'CustomScripts',
      excludeAppList: 'ExcludeAppList',
      uploadEndpoint: 'UploadEndpoint',
      uploadType: 'UploadType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      androidInstanceIdList: { 'type': 'array', 'itemType': 'string' },
      backupAll: 'boolean',
      backupFileId: 'string',
      backupFilePath: 'string',
      customScripts: { 'type': 'array', 'itemType': RecoveryFileRequestCustomScripts },
      excludeAppList: { 'type': 'array', 'itemType': 'string' },
      uploadEndpoint: 'string',
      uploadType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.androidInstanceIdList)) {
      $dara.Model.validateArray(this.androidInstanceIdList);
    }
    if(Array.isArray(this.customScripts)) {
      $dara.Model.validateArray(this.customScripts);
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

