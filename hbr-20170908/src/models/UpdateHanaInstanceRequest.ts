// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateHanaInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The alert settings. Set the value to INHERITED to use the same alert method as the backup vault.
   * 
   * @example
   * INHERITED
   */
  alertSetting?: string;
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * @example
   * cl-000axjt******c6j8
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the SAP HANA instance.
   * 
   * @example
   * SAP-HANA-DEV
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
   * This parameter is required.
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
   * **********
   */
  password?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aekzvx7d3c4kpny
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Specifies whether to enable SSL connections. Valid values:
   * - true: Enables SSL connections and uses SSL to connect to the database.
   * - false: Disables SSL connections and uses a standard connection to the database.
   * 
   * This parameter is required.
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
   * Specifies whether to verify the SSL certificate of the database server. Valid values:
   * - true: Verifies the certificate.
   * - false: Does not verify the certificate.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  validateCertificate?: boolean;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-0003v4ah******9xp
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      alertSetting: 'AlertSetting',
      clusterId: 'ClusterId',
      hanaName: 'HanaName',
      host: 'Host',
      instanceNumber: 'InstanceNumber',
      password: 'Password',
      resourceGroupId: 'ResourceGroupId',
      useSsl: 'UseSsl',
      userName: 'UserName',
      validateCertificate: 'ValidateCertificate',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertSetting: 'string',
      clusterId: 'string',
      hanaName: 'string',
      host: 'string',
      instanceNumber: 'number',
      password: 'string',
      resourceGroupId: 'string',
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

