// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetDetailResponseBodyDetailIpPool extends $dara.Model {
  /**
   * @remarks
   * The ID of the associated IP pool.
   * 
   * @example
   * 55xxxcff-ff22-4c00-854b-8997xxxxxx3a
   */
  ipPoolId?: string;
  /**
   * @remarks
   * The name of the associated IP pool.
   * 
   * @example
   * demo-ip-pool
   */
  ipPoolName?: string;
  static names(): { [key: string]: string } {
    return {
      ipPoolId: 'IpPoolId',
      ipPoolName: 'IpPoolName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipPoolId: 'string',
      ipPoolName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ConfigSetDetailResponseBodyDetailValidationOption extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the address validation feature is enabled.
   * 
   * - true: Enabled. This corresponds to the BASIC_ONLY mode of the ValidateEmail operation.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The list of primary recipient address validation statuses to block. Before sending an email, the system pre-validates the recipient address. Emails whose primary validation status matches a status in this list are rejected.
   */
  forbiddenStatusList?: string[];
  /**
   * @remarks
   * The list of secondary recipient address validation statuses to block. This list provides more fine-grained blocking control than primary statuses and takes effect as a union with ForbiddenStatusList. An email is blocked if its status matches any status in either list.
   */
  forbiddenSubStatusList?: string[];
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      forbiddenStatusList: 'ForbiddenStatusList',
      forbiddenSubStatusList: 'ForbiddenSubStatusList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      forbiddenStatusList: { 'type': 'array', 'itemType': 'string' },
      forbiddenSubStatusList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.forbiddenStatusList)) {
      $dara.Model.validateArray(this.forbiddenStatusList);
    }
    if(Array.isArray(this.forbiddenSubStatusList)) {
      $dara.Model.validateArray(this.forbiddenSubStatusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ConfigSetDetailResponseBodyDetail extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * This is a sample configuration set
   */
  description?: string;
  /**
   * @remarks
   * The ID of the configuration set.
   * 
   * @example
   * a3xxxfee-f95e-459c-a15e-fd5xxxxxx1ba
   */
  id?: string;
  /**
   * @remarks
   * The associated IP pool.
   */
  ipPool?: ConfigSetDetailResponseBodyDetailIpPool;
  /**
   * @remarks
   * Specifies whether to fall back to the public channel for sending when an issue occurs with the associated dedicated IP pool.
   * 
   * - true (Fallback): During each delivery, the system excludes dedicated IPs that are throttled or blacklisted by the destination mailbox provider, and prioritizes other available IPs in the pool. If all IPs in the pool are throttled or blacklisted by the provider, the system automatically switches to the public channel to ensure delivery success. The system automatically resumes using dedicated IPs after the throttling or blacklisting is lifted.
   * - false (No fallback): The system uses only the associated dedicated IP pool for sending. If IPs in the pool are throttled or blacklisted, the system continues to use them for delivery, which may cause delivery failures or delays, but ensures that the sending IP is always your dedicated IP.
   * 
   * @example
   * true
   */
  isPublicChannelBackoff?: boolean;
  /**
   * @remarks
   * The name of the configuration set.
   * 
   * @example
   * demo-config
   */
  name?: string;
  /**
   * @remarks
   * The address validation feature options.
   */
  validationOption?: ConfigSetDetailResponseBodyDetailValidationOption;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      ipPool: 'IpPool',
      isPublicChannelBackoff: 'IsPublicChannelBackoff',
      name: 'Name',
      validationOption: 'ValidationOption',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'string',
      ipPool: ConfigSetDetailResponseBodyDetailIpPool,
      isPublicChannelBackoff: 'boolean',
      name: 'string',
      validationOption: ConfigSetDetailResponseBodyDetailValidationOption,
    };
  }

  validate() {
    if(this.ipPool && typeof (this.ipPool as any).validate === 'function') {
      (this.ipPool as any).validate();
    }
    if(this.validationOption && typeof (this.validationOption as any).validate === 'function') {
      (this.validationOption as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ConfigSetDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The configuration set information.
   */
  detail?: ConfigSetDetailResponseBodyDetail;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 2EFAAA31-5CA9-5EC6-9319-637E06782EB5
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      detail: 'Detail',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: ConfigSetDetailResponseBodyDetail,
      requestId: 'string',
    };
  }

  validate() {
    if(this.detail && typeof (this.detail as any).validate === 'function') {
      (this.detail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

