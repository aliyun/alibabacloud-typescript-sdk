// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetListResponseBodyConfigSetsIpPool extends $dara.Model {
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

export class ConfigSetListResponseBodyConfigSetsValidationOption extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the address validation feature is enabled.
   * - true: Enabled. This corresponds to the BASIC_ONLY mode of the ValidateEmail operation.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The list of primary recipient address validation statuses to block. Before sending, the system pre-validates the recipient address. Emails whose primary validation status matches a status in this list are rejected.
   */
  forbiddenStatusList?: string[];
  /**
   * @remarks
   * The list of secondary recipient address validation statuses to block. This provides finer-grained blocking control than primary statuses and takes effect as a union with ForbiddenStatusList. An email is blocked if its status matches any status in either list.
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

export class ConfigSetListResponseBodyConfigSets extends $dara.Model {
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
   * The list of associated sender addresses.
   */
  fromAddresses?: string[];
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
   * The IP pool.
   */
  ipPool?: ConfigSetListResponseBodyConfigSetsIpPool;
  /**
   * @remarks
   * Specifies whether to fall back to the public channel when an issue occurs with the associated dedicated IP pool.
   * - true (fallback): During each delivery, the system excludes dedicated IPs that are throttled or blocklisted by the destination mailbox provider and prioritizes other available IPs in the pool. If all IPs in the pool are throttled or blocklisted by the provider, the system automatically switches to the public channel to ensure delivery success. The system automatically resumes using dedicated IPs after the throttling or blocklisting is lifted.
   * - false (no fallback): The system uses only the associated dedicated IP pool. If IPs in the pool are throttled or blocklisted, the system continues to use them, which may cause delivery failures or delays but ensures that the sender IP is always your dedicated IP.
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
  validationOption?: ConfigSetListResponseBodyConfigSetsValidationOption;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      fromAddresses: 'FromAddresses',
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
      fromAddresses: { 'type': 'array', 'itemType': 'string' },
      id: 'string',
      ipPool: ConfigSetListResponseBodyConfigSetsIpPool,
      isPublicChannelBackoff: 'boolean',
      name: 'string',
      validationOption: ConfigSetListResponseBodyConfigSetsValidationOption,
    };
  }

  validate() {
    if(Array.isArray(this.fromAddresses)) {
      $dara.Model.validateArray(this.fromAddresses);
    }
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

export class ConfigSetListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of configuration sets.
   */
  configSets?: ConfigSetListResponseBodyConfigSets[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Indicates whether a next page exists.
   * 
   * @example
   * false
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 019FE96C-7299-5447-AAEA-AC5629849EEF
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the request conditions.
   * 
   * @example
   * 5
   */
  totalCounts?: number;
  static names(): { [key: string]: string } {
    return {
      configSets: 'ConfigSets',
      currentPage: 'CurrentPage',
      hasMore: 'HasMore',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCounts: 'TotalCounts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configSets: { 'type': 'array', 'itemType': ConfigSetListResponseBodyConfigSets },
      currentPage: 'number',
      hasMore: 'boolean',
      pageSize: 'number',
      requestId: 'string',
      totalCounts: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.configSets)) {
      $dara.Model.validateArray(this.configSets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

