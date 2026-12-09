// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelBackupJobRequest extends $dara.Model {
  /**
   * @remarks
   * The edition type. Valid values: BASIC and STANDARD. Default value: STANDARD.
   * 
   * @example
   * STANDARD
   */
  edition?: string;
  /**
   * @remarks
   * The ID of the backup job.
   * 
   * This parameter is required.
   * 
   * @example
   * j-******************************
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-*****************************
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'Edition',
      jobId: 'JobId',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      jobId: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

