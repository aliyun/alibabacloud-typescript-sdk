// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHanaInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The alert settings. Valid values:
   * - INHERITED: Uses the same alert method as the backup vault.
   * 
   * @example
   * INHERITED
   */
  alertSetting?: string;
  /**
   * @remarks
   * The name of the RAM role created in the source account for cross-account backup managed by the current account.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The cross-account backup type. Valid values:
   * - **SELF_ACCOUNT**: Backs up resources within the current account.
   * - **CROSS_ACCOUNT**: Backs up resources across accounts.
   * 
   * @example
   * CROSS_ACCOUNT
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The ID of the source account for cross-account backup managed by the current account.
   * 
   * @example
   * 158975xxxxx4625
   */
  crossAccountUserId?: number;
  /**
   * @remarks
   * The instance IDs of all nodes of the HANA system to be registered. Cloud Backup installs backup clients on these nodes.
   * 
   * @example
   * [\"i-uf6ir9y******hvisj\"]
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The name of the SAP HANA instance.
   * 
   * @example
   * HANA-DEV
   */
  hanaName?: string;
  /**
   * @remarks
   * The private or internal IP address of the primary node of the SAP HANA instance.
   * 
   * @example
   * 47.100.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * The instance number specified when SAP HANA is installed.
   * 
   * @example
   * 00
   */
  instanceNumber?: number;
  /**
   * @remarks
   * The password used to connect to the SAP HANA instance.
   * 
   * @example
   * ************
   */
  password?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfm4ebtpkzx7zy
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The system ID (SID) of the SAP HANA database. For more information, see [How to find SID](https://answers.sap.com/questions/555192/how-to-find-sid-user-and-instance-number-of-hana-d.html?spm=a2c4g.11186623.0.0.55c34b4ftZeXNK).
   * 
   * @example
   * HXE
   */
  sid?: string;
  /**
   * @remarks
   * Specifies whether to enable SSL connections to securely connect to the database.
   * 
   * @example
   * true
   */
  useSsl?: boolean;
  /**
   * @remarks
   * The username of the SYSTEMDB database.
   * 
   * @example
   * admin
   */
  userName?: string;
  /**
   * @remarks
   * Specifies whether to validate the SSL certificate of the database server.
   * 
   * @example
   * false
   */
  validateCertificate?: boolean;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * This parameter is required.
   * 
   * @example
   * v-0003v4a******gfv2
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      alertSetting: 'AlertSetting',
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
      ecsInstanceId: 'EcsInstanceId',
      hanaName: 'HanaName',
      host: 'Host',
      instanceNumber: 'InstanceNumber',
      password: 'Password',
      resourceGroupId: 'ResourceGroupId',
      sid: 'Sid',
      useSsl: 'UseSsl',
      userName: 'UserName',
      validateCertificate: 'ValidateCertificate',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertSetting: 'string',
      crossAccountRoleName: 'string',
      crossAccountType: 'string',
      crossAccountUserId: 'number',
      ecsInstanceId: 'string',
      hanaName: 'string',
      host: 'string',
      instanceNumber: 'number',
      password: 'string',
      resourceGroupId: 'string',
      sid: 'string',
      useSsl: 'boolean',
      userName: 'string',
      validateCertificate: 'boolean',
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

