// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetCreateShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the configuration set. The description can be up to 50 characters in length.
   * 
   * @example
   * This is a sample configuration set
   */
  description?: string;
  /**
   * @remarks
   * The ID of the associated IP pool. This parameter is optional.
   * 
   * @example
   * 55xxxcff-ff22-4c00-854b-899xxxxxxe3a
   */
  ipPoolId?: string;
  /**
   * @remarks
   * Specifies whether to fall back to the public channel when an issue occurs with the associated dedicated IP pool.
   * 
   * - true: Falls back to the public channel. During each delivery attempt, the system excludes dedicated IPs that are throttled or blacklisted by the target mailbox provider and prioritizes other available IPs in the pool. If all IPs in the pool are throttled or blacklisted by the mailbox provider, the system automatically uses the public channel to ensure the delivery success rate. The system automatically resumes using dedicated IPs after the throttling or blacklisting is lifted.
   * - false: Does not fall back to the public channel. The system uses only the associated dedicated IP pool. If IPs in the pool are throttled or blacklisted, the system continues to use them, which may cause delivery failures or delays but ensures that the sender IP is always your dedicated IP.
   */
  isPublicChannelBackoff?: boolean;
  /**
   * @remarks
   * The name of the configuration set. This parameter is required. The name can be up to 50 characters in length and must be unique.
   * 
   * @example
   * demo-config
   */
  name?: string;
  /**
   * @remarks
   * The options for the email address validation feature.
   * 
   * **if can be null:**
   * false
   */
  validationOptionShrink?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      ipPoolId: 'IpPoolId',
      isPublicChannelBackoff: 'IsPublicChannelBackoff',
      name: 'Name',
      validationOptionShrink: 'ValidationOption',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      ipPoolId: 'string',
      isPublicChannelBackoff: 'boolean',
      name: 'string',
      validationOptionShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

