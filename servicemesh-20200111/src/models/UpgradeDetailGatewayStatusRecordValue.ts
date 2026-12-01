// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeDetailGatewayStatusRecordValue extends $dara.Model {
  /**
   * @remarks
   * The upgrade status of the ASM gateway. Valid values:
   * 
   * - `upgrading`: The gateway is being upgraded.
   * 
   * - `pending`: The upgrade is pending.
   * 
   * - `finished`: The upgrade is complete.
   * 
   * - `notStart`: The upgrade has not started.
   * 
   * - `failed`: The upgrade failed.
   * 
   * - `unknown`: The status is unknown.
   * 
   * @example
   * upgrading
   */
  status?: string;
  /**
   * @remarks
   * The additional status information about the ASM gateway.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The version of the ASM gateway.
   * 
   * @example
   * 1.9.7
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'Status',
      message: 'Message',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
      message: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

