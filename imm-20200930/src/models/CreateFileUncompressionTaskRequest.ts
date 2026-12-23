// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CredentialConfig } from "./CredentialConfig";
import { Notification } from "./Notification";


export class CreateFileUncompressionTaskRequest extends $dara.Model {
  /**
   * @remarks
   * **Leave this parameter empty unless otherwise required.**
   * 
   * The chain authorization configuration. This parameter is optional. For more information, see [Use chain authorization to access resources of other entities](https://help.aliyun.com/document_detail/465340.html).
   */
  credentialConfig?: CredentialConfig;
  /**
   * @remarks
   * The message notification configuration. For details, click Notification. For the format of asynchronous notification messages, see [Asynchronous notification message format](https://help.aliyun.com/document_detail/2743997.html).
   * 
   * > Intelligent Media Management does not support specifying a callback URL for API callbacks. Use MNS.
   * >
   */
  notification?: Notification;
  /**
   * @remarks
   * The password of the encrypted archive.
   * 
   * @example
   * 123456
   */
  password?: string;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The list of files to extract. If this parameter is empty, the entire archive is extracted. Default value: empty.
   */
  selectedFiles?: string[];
  /**
   * @remarks
   * The OSS URL of the archive.
   * 
   * The OSS URL format is oss://${Bucket}/${Object}. `${Bucket}` is the name of the OSS bucket that resides in the same region as the current project. `${Object}` is the full path of compressed file, including compressed file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://test-bucket/test-object.zip
   */
  sourceURI?: string;
  /**
   * @remarks
   * The destination OSS URL for the extracted files. The selected files or the entire archive are extracted to this URL.
   * 
   * The OSS URL format is oss://${Bucket}/${Object}. `${Bucket}` is the name of the OSS bucket that resides in the same region as the current project. `${Object}` is the full path of the file, including the file name extension.
   * 
   * @example
   * oss://test-bucket/test-dir/
   */
  targetURI?: string;
  /**
   * @remarks
   * The custom user data. This data is returned in asynchronous message notifications to help you associate and process the notifications in your system. The maximum length is 2,048 bytes.
   * 
   * @example
   * test-data
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      credentialConfig: 'CredentialConfig',
      notification: 'Notification',
      password: 'Password',
      projectName: 'ProjectName',
      selectedFiles: 'SelectedFiles',
      sourceURI: 'SourceURI',
      targetURI: 'TargetURI',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialConfig: CredentialConfig,
      notification: Notification,
      password: 'string',
      projectName: 'string',
      selectedFiles: { 'type': 'array', 'itemType': 'string' },
      sourceURI: 'string',
      targetURI: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(this.credentialConfig && typeof (this.credentialConfig as any).validate === 'function') {
      (this.credentialConfig as any).validate();
    }
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    if(Array.isArray(this.selectedFiles)) {
      $dara.Model.validateArray(this.selectedFiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

