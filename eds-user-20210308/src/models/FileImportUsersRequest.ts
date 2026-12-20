// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FileImportUsersRequest extends $dara.Model {
  /**
   * @remarks
   * The automatic lock time of the convenience account, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2027-12-31 18:00:00
   */
  autoLockTime?: string;
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The object key of the user file to import in OSS.
   * 
   * @example
   * import_user_file_folder/1234567890123456/00000000-0000-4000-8000-000000000001_example-users.xlsx
   */
  filePath?: string;
  /**
   * @remarks
   * Specifies whether to set the imported account as the local administrator of the cloud desktop.
   */
  isLocalAdmin?: boolean;
  /**
   * @remarks
   * The activation type of the convenience account to import.
   * 
   * @example
   * Normal
   */
  ownerType?: string;
  /**
   * @remarks
   * The password validity period of the imported account, in days.
   * 
   * @example
   * 30
   */
  passwordExpireDays?: number;
  static names(): { [key: string]: string } {
    return {
      autoLockTime: 'AutoLockTime',
      businessChannel: 'BusinessChannel',
      filePath: 'FilePath',
      isLocalAdmin: 'IsLocalAdmin',
      ownerType: 'OwnerType',
      passwordExpireDays: 'PasswordExpireDays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoLockTime: 'string',
      businessChannel: 'string',
      filePath: 'string',
      isLocalAdmin: 'boolean',
      ownerType: 'string',
      passwordExpireDays: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

