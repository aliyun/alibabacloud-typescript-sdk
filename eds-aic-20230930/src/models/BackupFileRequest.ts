// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BackupFileRequestCustomScripts extends $dara.Model {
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
   * The internal endpoint of the user OSS, which must end with -internal.aliyuncs.com.
   * 
   * @example
   * oss-cn-hangzhou-internal.aliyuncs.com
   */
  ossEndpoint?: string;
  /**
   * @remarks
   * The objectKey of the user OSS, which is the path of the script in the bucket.
   * 
   * @example
   * script/backup.sh
   */
  ossObjectKey?: string;
  /**
   * @remarks
   * The region of the user OSS bucket, which must be the same as the instance region.
   * 
   * @example
   * cn-hangzhou
   */
  ossRegion?: string;
  /**
   * @remarks
   * Optional. The list of instance IDs bound to this script, which must be a subset of the current AndroidInstanceIdList. If this parameter is not specified, the script serves as the full fallback script for the current task. The maximum number of instance IDs is 100.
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

export class BackupFileRequest extends $dara.Model {
  /**
   * @remarks
   * The list of instance IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * acp-bhiqzl82zfebta****
   */
  androidInstanceIdList?: string[];
  /**
   * @remarks
   * Specifies whether to back up the entire instance.
   * 
   * @example
   * false
   */
  backupAll?: boolean;
  /**
   * @remarks
   * The name of the backup file.
   * 
   * @example
   * MyBackup
   */
  backupFileName?: string;
  /**
   * @remarks
   * The upload path for the backup file.
   * > If you upload the file to an OSS bucket, call the describeBuckets operation to obtain the bucketName, and select ossObjectList to obtain the key. The key is the folder path in the OSS bucket. Concatenate them into `oss://${bucketName}/${key}`.
   * 
   * This parameter is required.
   */
  backupFilePath?: string;
  /**
   * @remarks
   * The user-defined backup scripts (optional). If this parameter is not specified, all instances use the built-in scripts of the platform, and the behavior remains exactly the same as before. Each item represents a script. If TestInstanceIds is specified, only the instances in the list use this script, and the list must be a subset of AndroidInstanceIdList. If TestInstanceIds is not specified, the script serves as the full fallback script for this task, and at most one item without TestInstanceIds is allowed per task. The array limit is 11. Contact Wuying technical support to use this field.
   * 
   * @example
   * [{"OssBucket":"my-bucket","OssObjectKey":"script/backup.sh","OssEndpoint":"oss-cn-hangzhou-internal.aliyuncs.com","OssRegion":"cn-hangzhou"}]
   */
  customScripts?: BackupFileRequestCustomScripts[];
  /**
   * @remarks
   * The description of the backup file.
   * 
   * @example
   * This is a request to back up /data
   */
  description?: string;
  /**
   * @remarks
   * The list of application package names excluded from full-instance backup. For matched applications, only APK collection is skipped, and user data is backed up as usual. If this parameter is not specified, no applications are excluded.
   * 
   * @example
   * com.android.chrome
   */
  excludeAppList?: string[];
  /**
   * @remarks
   * The list of file paths in the Android container to exclude from the backup.
   * 
   * @example
   * /data/exclude.txt
   */
  excludeSourceFilePathList?: string[];
  /**
   * @remarks
   * The list of application package names to back up.
   * 
   * @example
   * com.example.xhs
   */
  sourceAppList?: string[];
  /**
   * @remarks
   * The list of file paths to back up.
   * 
   * @example
   * /data
   */
  sourceFilePathList?: string[];
  /**
   * @remarks
   * The domain name of the backup endpoint.
   * > If you upload the file to an OSS bucket, call the describeBuckets operation to obtain the bucket. If the cloud phone and the bucket are in the same region, obtain the intranetEndpoint field. If they are in different regions, obtain the extranetEndpoint field.
   * 
   * @example
   * oss-cn-shanghai-internal.aliyuncs.com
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
      backupFileName: 'BackupFileName',
      backupFilePath: 'BackupFilePath',
      customScripts: 'CustomScripts',
      description: 'Description',
      excludeAppList: 'ExcludeAppList',
      excludeSourceFilePathList: 'ExcludeSourceFilePathList',
      sourceAppList: 'SourceAppList',
      sourceFilePathList: 'SourceFilePathList',
      uploadEndpoint: 'UploadEndpoint',
      uploadType: 'UploadType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      androidInstanceIdList: { 'type': 'array', 'itemType': 'string' },
      backupAll: 'boolean',
      backupFileName: 'string',
      backupFilePath: 'string',
      customScripts: { 'type': 'array', 'itemType': BackupFileRequestCustomScripts },
      description: 'string',
      excludeAppList: { 'type': 'array', 'itemType': 'string' },
      excludeSourceFilePathList: { 'type': 'array', 'itemType': 'string' },
      sourceAppList: { 'type': 'array', 'itemType': 'string' },
      sourceFilePathList: { 'type': 'array', 'itemType': 'string' },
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
    if(Array.isArray(this.excludeSourceFilePathList)) {
      $dara.Model.validateArray(this.excludeSourceFilePathList);
    }
    if(Array.isArray(this.sourceAppList)) {
      $dara.Model.validateArray(this.sourceAppList);
    }
    if(Array.isArray(this.sourceFilePathList)) {
      $dara.Model.validateArray(this.sourceFilePathList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

