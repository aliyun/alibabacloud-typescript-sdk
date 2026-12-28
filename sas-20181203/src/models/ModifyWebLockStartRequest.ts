// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebLockStartRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the Defense mode (pattern). Valid values:
   * 
   * - **block**: block
   * - **audit**: alerting
   * 
   * This parameter is required.
   * 
   * @example
   * block
   */
  defenceMode?: string;
  /**
   * @remarks
   * Specifies the protected directories. Separate multiple directories with commas (,).
   * 
   * When stored on the server, a forward slash (/) is automatically appended to the end of the directory path. We recommend that you use a unified path format with a trailing slash to avoid matching inconsistencies.
   * 
   * This parameter is required.
   * 
   * @example
   * /home/admin/tomcat
   */
  dir?: string;
  /**
   * @remarks
   * Specifies the folder paths for which web tamper-proofing is not required (excluded folders).
   * > You must configure this parameter when the Defense mode (pattern) **Mode** is set to **blacklist**.
   * 
   * @example
   * /home/admin/java
   */
  exclusiveDir?: string;
  /**
   * @remarks
   * Specifies the files for which web tamper-proofing is not enabled (excluded files).
   * > You must configure this parameter when the Defense mode (pattern) **Mode** is set to **blacklist**.
   * 
   * @example
   * /home/admin/tomcat/localhost.log
   */
  exclusiveFile?: string;
  /**
   * @remarks
   * Specifies the file types for which web tamper-proofing is not required (excluded file types). Separate multiple file types with semicolons. Valid values:
   * - php
   * - jsp
   * - asp
   * - aspx
   * - js
   * - cgi
   * - html
   * - htm
   * - xml
   * - shtml
   * - shtm
   * - jpg
   * - gif
   * - png
   * 
   * > You must configure this parameter when the Defense mode (pattern) **Mode** is set to **blacklist**.
   * 
   * @example
   * jpg
   */
  exclusiveFileType?: string;
  /**
   * @remarks
   * Specifies the file types that require web tamper-proofing. Separate multiple file types with semicolons. Valid values:
   * - php
   * - jsp
   * - asp
   * - aspx
   * - js
   * - cgi
   * - html
   * - htm
   * - xml
   * - shtml
   * - shtm
   * - jpg
   * - gif
   * - png
   * 
   * > You must configure this parameter when the Defense mode (pattern) **Mode** is set to **whitelist**.
   * 
   * @example
   * php
   */
  inclusiveFileType?: string;
  /**
   * @remarks
   * Configures the local backup path to securely back up the protected directories.  
   * The format of the protected directory path may differ between Linux and Windows servers. Make sure that you enter the correct format. You can refer to the following directory formats:
   *  - Linux server: /usr/local/aegis/bak
   *  - Windows server: C:\Program Files (x86)\Alibaba\Aegis\bak
   * 
   * This parameter is required.
   * 
   * @example
   * /usr/local/backup
   */
  localBackupDir?: string;
  /**
   * @remarks
   * Specifies the protection mode. Valid values:
   * - **whitelist**: whitelist mode, which protects the added protected directories and file types
   * - **blacklist**: blacklist mode, which protects all subdirectories, file types, and specified files that are not excluded under the added protected directories
   * 
   * This parameter is required.
   * 
   * @example
   * whitelist
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the Resource Directory (folder) member accounts (Alibaba Cloud accounts).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the UUID of the server to be protected.
   * 
   * This parameter is required.
   * 
   * @example
   * 80d2f7d6-31a9-4d7f-8ff4-7ecc42f89ca****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      defenceMode: 'DefenceMode',
      dir: 'Dir',
      exclusiveDir: 'ExclusiveDir',
      exclusiveFile: 'ExclusiveFile',
      exclusiveFileType: 'ExclusiveFileType',
      inclusiveFileType: 'InclusiveFileType',
      localBackupDir: 'LocalBackupDir',
      mode: 'Mode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenceMode: 'string',
      dir: 'string',
      exclusiveDir: 'string',
      exclusiveFile: 'string',
      exclusiveFileType: 'string',
      inclusiveFileType: 'string',
      localBackupDir: 'string',
      mode: 'string',
      resourceDirectoryAccountId: 'number',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

