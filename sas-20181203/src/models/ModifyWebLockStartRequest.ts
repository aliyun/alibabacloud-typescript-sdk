// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebLockStartRequest extends $dara.Model {
  /**
   * @remarks
   * The protection mode. Valid values:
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
   * Specifies the protected directory. Separate multiple directories with commas (,).
   * 
   * When the server stores the directory, a slash (/) is automatically appended to the end of the directory path. Use a path format with a trailing slash to avoid matching inconsistencies.
   * 
   * This parameter is required.
   * 
   * @example
   * /home/admin/tomcat
   */
  dir?: string;
  /**
   * @remarks
   * Specifies the directory addresses for which web tamper-proofing protection is not required, which are excluded directories.
   * > If the protection mode **Mode** is set to **blacklist**, you must configure this parameter.
   * 
   * @example
   * /home/admin/java
   */
  exclusiveDir?: string;
  /**
   * @remarks
   * Specifies the files for which web tamper-proofing protection is not required, which are excluded files.
   * > If the protection mode **Mode** is set to **blacklist**, you must configure this parameter.
   * 
   * @example
   * /home/admin/tomcat/localhost.log
   */
  exclusiveFile?: string;
  /**
   * @remarks
   * Specifies the file types for which web tamper-proofing protection is not required, which are excluded file types. Separate multiple file types with semicolons. Valid values:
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
   * > If the protection mode **Mode** is set to **blacklist**, you must configure this parameter.
   * 
   * @example
   * jpg
   */
  exclusiveFileType?: string;
  /**
   * @remarks
   * Specifies the file types that require web tamper-proofing protection. Separate multiple file types with semicolons. Valid values:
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
   * > If the protection mode **Mode** is set to **whitelist**, you must configure this parameter.
   * 
   * @example
   * php
   */
  inclusiveFileType?: string;
  /**
   * @remarks
   * Configures the local backup path to securely back up the protected directory.  
   * The format of the protected directory address may differ between Linux and Windows servers. Make sure that you enter the correct format. You can refer to the following directory formats:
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
   * Specifies the protection type. Valid values:
   * - **whitelist**: whitelist mode. Protects the added protected directories and file types.
   * - **blacklist**: blacklist mode. Protects all non-excluded subdirectories, file types, and specified files under the added protected directory.
   * 
   * This parameter is required.
   * 
   * @example
   * whitelist
   */
  mode?: string;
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

