// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResetLogShipperRequestLogMetaList extends $dara.Model {
  /**
   * @remarks
   * The Logstore to be configured.
   * > You can call the [DescribeLogMeta](~~DescribeLogMeta~~) operation to obtain the value of this parameter.
   * 
   * @example
   * sas-security-log
   */
  configLogStore?: string;
  /**
   * @remarks
   * The retention period of data in the hot storage tier of the Logstore.
   * 
   * > The value must be greater than or equal to 7 days and less than the log retention period. Specifying the retention period of data in the hot storage tier for a single Logstore overrides the global settings.
   * 
   * @example
   * 7
   */
  hotTtl?: number;
  /**
   * @remarks
   * The current enabling status. Valid values:
   * - **disabled**: Disabled.
   * - **enabled**: Enabled.
   * 
   * @example
   * enabled
   */
  status?: string;
  /**
   * @remarks
   * The log retention period of the Logstore in days.
   * 
   * > Specifying the log retention period for a single Logstore overrides the global settings.
   * 
   * @example
   * 60
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      configLogStore: 'ConfigLogStore',
      hotTtl: 'HotTtl',
      status: 'Status',
      ttl: 'Ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configLogStore: 'string',
      hotTtl: 'number',
      status: 'string',
      ttl: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ResetLogShipperRequest extends $dara.Model {
  /**
   * @remarks
   * The global retention period of data in the hot storage tier.
   * 
   * > The value must be greater than or equal to 7 days and less than the log retention period.
   * 
   * @example
   * 7
   */
  hotTtl?: number;
  /**
   * @remarks
   * The configuration information of the log analysis feature in Security Center.
   */
  logMetaList?: ResetLogShipperRequestLogMetaList[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The global log retention period in days.
   * 
   * > This parameter is supported only in the pay-as-you-go billing mode for logs.
   * 
   * @example
   * 180
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      hotTtl: 'HotTtl',
      logMetaList: 'LogMetaList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ttl: 'Ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hotTtl: 'number',
      logMetaList: { 'type': 'array', 'itemType': ResetLogShipperRequestLogMetaList },
      resourceDirectoryAccountId: 'number',
      ttl: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.logMetaList)) {
      $dara.Model.validateArray(this.logMetaList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

