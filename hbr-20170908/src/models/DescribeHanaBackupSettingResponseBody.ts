// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHanaBackupSettingResponseBodyHanaBackupSetting extends $dara.Model {
  /**
   * @remarks
   * The configuration file for catalog backups.
   * 
   * @example
   * /usr/sap/SID/SYS/global/hdb/opt/hdbconfig/param
   */
  catalogBackupParameterFile?: string;
  /**
   * @remarks
   * Indicates whether Backint is used for catalog backups. Valid values:
   * - true: Backint is used.
   * - false: Backint is not used.
   * 
   * @example
   * false
   */
  catalogBackupUsingBackint?: boolean;
  /**
   * @remarks
   * The configuration file for data backups.
   * 
   * @example
   * /usr/sap/SID/SYS/global/hdb/opt/hdbconfig/param
   */
  dataBackupParameterFile?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * SYSTEMDB
   */
  databaseName?: string;
  /**
   * @remarks
   * Indicates whether automatic log backup is enabled. Valid values:
   * - **true**: Automatic log backup is enabled.
   * - **false**: Automatic log backup is not enabled.
   * 
   * @example
   * true
   */
  enableAutoLogBackup?: boolean;
  /**
   * @remarks
   * The configuration file for log backups.
   * 
   * @example
   * /usr/sap/SID/SYS/global/hdb/opt/hdbconfig/param
   */
  logBackupParameterFile?: string;
  /**
   * @remarks
   * The log backup time interval, in seconds.
   * 
   * @example
   * 900
   */
  logBackupTimeout?: number;
  /**
   * @remarks
   * Indicates whether log backups are stored in Backint. Valid values:
   * - true: Log backups are stored in Backint.
   * - false: Log backups are not stored in Backint.
   * 
   * @example
   * true
   */
  logBackupUsingBackint?: boolean;
  static names(): { [key: string]: string } {
    return {
      catalogBackupParameterFile: 'CatalogBackupParameterFile',
      catalogBackupUsingBackint: 'CatalogBackupUsingBackint',
      dataBackupParameterFile: 'DataBackupParameterFile',
      databaseName: 'DatabaseName',
      enableAutoLogBackup: 'EnableAutoLogBackup',
      logBackupParameterFile: 'LogBackupParameterFile',
      logBackupTimeout: 'LogBackupTimeout',
      logBackupUsingBackint: 'LogBackupUsingBackint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogBackupParameterFile: 'string',
      catalogBackupUsingBackint: 'boolean',
      dataBackupParameterFile: 'string',
      databaseName: 'string',
      enableAutoLogBackup: 'boolean',
      logBackupParameterFile: 'string',
      logBackupTimeout: 'number',
      logBackupUsingBackint: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHanaBackupSettingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The backup settings.
   */
  hanaBackupSetting?: DescribeHanaBackupSettingResponseBodyHanaBackupSetting;
  /**
   * @remarks
   * The returned message. If the request is successful, "successful" is returned. If an error occurs, the corresponding error message is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 9D0DB5BC-5071-5ADF-BCD1-14EBB0C17C54
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - true: Successful.
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      hanaBackupSetting: 'HanaBackupSetting',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      hanaBackupSetting: DescribeHanaBackupSettingResponseBodyHanaBackupSetting,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.hanaBackupSetting && typeof (this.hanaBackupSetting as any).validate === 'function') {
      (this.hanaBackupSetting as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

