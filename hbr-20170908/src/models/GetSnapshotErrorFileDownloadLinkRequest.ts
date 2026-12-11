// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSnapshotErrorFileDownloadLinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup client. Optional.
   * 
   * @example
   * c-000***o48
   */
  clientId?: string;
  /**
   * @remarks
   * The file that records backup failure information, including information about partially completed backups. Set the value to the ErrorFile field returned by operations such as ListSnapshots. The value is typically the backup job ID with a .csv suffix. Temporary report files that start with temp/ are also supported.
   * 
   * @example
   * job-000***gb6_0.csv
   */
  errorFile?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not specify this parameter.
   * 
   * @example
   * Deprecated
   */
  token?: string;
  /**
   * @remarks
   * The ID of the backup vault. Optional.
   * 
   * @example
   * v-000***jtz
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      clientId: 'ClientId',
      errorFile: 'ErrorFile',
      token: 'Token',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientId: 'string',
      errorFile: 'string',
      token: 'string',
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

