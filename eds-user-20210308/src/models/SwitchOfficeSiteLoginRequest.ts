// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SwitchOfficeSiteLoginRequest extends $dara.Model {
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
   * Specifies whether to enable the workspace logon feature.
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

