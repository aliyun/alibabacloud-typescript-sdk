// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GrantSwitchAgreementRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to agree to the data migration from the Hong Kong (China) region to the Singapore data center. Valid values:
   * - **true**: Agree.
   * - **false**: Disagree.
   * 
   * @example
   * true
   */
  isAgree?: boolean;
  /**
   * @remarks
   * Specifies whether the user has confirmed the data migration from the Hong Kong (China) region to the Singapore data center. Valid values:
   * - **true**: Confirmed. The user has confirmed the data migration from the Hong Kong (China) region to the Singapore data center, and no notification pop-up is displayed subsequently.
   * - **false**: Not confirmed. The user has not confirmed the data migration from the Hong Kong (China) region to the Singapore data center, and the notification pop-up is still displayed subsequently.
   */
  isConfirmed?: boolean;
  /**
   * @remarks
   * Specifies whether to schedule the data migration from the Hong Kong (China) region to the Singapore data center within 24 hours. Valid values:
   * - **true**: Schedules the switchover within 24 hours.
   * - **false**: Does not schedule the switchover. For users who have cloud services in the Hong Kong (China) region, data migration is automatically completed on March 5, 2026. For users who do not have cloud services in the Hong Kong (China) region, data migration is automatically completed on November 17, 2025.
   * 
   * @example
   * true
   */
  isImmediate?: boolean;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The switchover type. Valid values:
   * - **sg_switch**: Performs data migration from the Hong Kong (China) region to the Singapore data center.
   * 
   * @example
   * sg_switch
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      isAgree: 'IsAgree',
      isConfirmed: 'IsConfirmed',
      isImmediate: 'IsImmediate',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isAgree: 'boolean',
      isConfirmed: 'boolean',
      isImmediate: 'boolean',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

