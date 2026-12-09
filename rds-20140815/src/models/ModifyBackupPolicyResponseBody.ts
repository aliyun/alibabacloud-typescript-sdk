// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyBackupPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The backup compression method. Valid values:
   * * **0**: No compression.
   * * **1**: zlib compression.
   * * **2**: Parallel zlib compression.
   * * **4**: quicklz compression, with database and table restoration enabled.
   * * **8**: quicklz compression for MySQL 8.0, but database and table restoration is not supported.
   * 
   * @example
   * 4
   */
  compressType?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceID?: string;
  /**
   * @remarks
   * Specifies whether log backup is enabled. Valid values:
   * * **1**: Enabled.
   * * **0**: Disabled.
   * 
   * 
   * > By default, instance log backup is enabled for ApsaraDB RDS for SQL Server instances and cannot be shutdown.
   * 
   * @example
   * 1
   */
  enableBackupLog?: string;
  /**
   * @remarks
   * Specifies whether incremental backup is enabled.
   */
  enableIncrementDataBackup?: boolean;
  /**
   * @remarks
   * Specifies whether point-in-time recovery is enabled for the MySQL instance.
   */
  enablePitrProtection?: boolean;
  /**
   * @remarks
   * Specifies whether to unconditionally clear binary logs when the storage usage of a **MySQL** instance exceeds 80% or the remaining storage space is less than 5 GB.
   * 
   * @example
   * Disable
   */
  highSpaceUsageProtection?: string;
  /**
   * @remarks
   * The interval for high-frequency incremental backups, in minutes. Valid values: 60, 120, 240, 360, and 720.
   * 
   * @example
   * 120
   */
  incBackupInterval?: number;
  /**
   * @remarks
   * The local retention period of instance log backups for a **MySQL** instance, in hours.
   * 
   * @example
   * 18
   */
  localLogRetentionHours?: number;
  /**
   * @remarks
   * The maximum loop space usage of binary logs for a **MySQL** instance.
   * 
   * @example
   * 30
   */
  localLogRetentionSpace?: string;
  /**
   * @remarks
   * The number of local binary logs retained for a **MySQL** instance.
   * 
   * @example
   * 60
   */
  logBackupLocalRetentionNumber?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DA147739-AEAD-4417-9089-65E9B1D8240D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      compressType: 'CompressType',
      DBInstanceID: 'DBInstanceID',
      enableBackupLog: 'EnableBackupLog',
      enableIncrementDataBackup: 'EnableIncrementDataBackup',
      enablePitrProtection: 'EnablePitrProtection',
      highSpaceUsageProtection: 'HighSpaceUsageProtection',
      incBackupInterval: 'IncBackupInterval',
      localLogRetentionHours: 'LocalLogRetentionHours',
      localLogRetentionSpace: 'LocalLogRetentionSpace',
      logBackupLocalRetentionNumber: 'LogBackupLocalRetentionNumber',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      compressType: 'string',
      DBInstanceID: 'string',
      enableBackupLog: 'string',
      enableIncrementDataBackup: 'boolean',
      enablePitrProtection: 'boolean',
      highSpaceUsageProtection: 'string',
      incBackupInterval: 'number',
      localLogRetentionHours: 'number',
      localLogRetentionSpace: 'string',
      logBackupLocalRetentionNumber: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

