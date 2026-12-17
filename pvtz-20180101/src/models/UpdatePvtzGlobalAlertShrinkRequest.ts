// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePvtzGlobalAlertShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The supported language. Valid values:
   * - zh-CN: Chinese.
   * - en-US: English.
   * - ja: Japanese.
   * 
   * @example
   * zh-CN
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The list of global alert notification configurations.
   */
  alertConfigShrink?: string;
  /**
   * @remarks
   * The list of contact groups that receive alert notifications.
   */
  alertGroupShrink?: string;
  /**
   * @remarks
   * The client token used for backend request tracking.
   * 
   * @example
   * 7b96f4c93d52450b8a6a19c720de4831
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      alertConfigShrink: 'AlertConfig',
      alertGroupShrink: 'AlertGroup',
      clientToken: 'ClientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      alertConfigShrink: 'string',
      alertGroupShrink: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

