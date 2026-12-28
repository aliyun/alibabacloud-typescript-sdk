// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHoneypotEventTrendRequest extends $dara.Model {
  /**
   * @remarks
   * The end time in timestamp format.
   * 
   * @example
   * 1687831329169
   */
  endTimeStamp?: number;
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
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of risk levels.
   */
  riskLevelList?: string[];
  /**
   * @remarks
   * The IP address of the attack source.
   * 
   * This parameter is required.
   * 
   * @example
   * 10.91.254.***
   */
  srcIp?: string;
  /**
   * @remarks
   * The start time in timestamp format.
   * 
   * @example
   * 1683516557757
   */
  startTimeStamp?: number;
  static names(): { [key: string]: string } {
    return {
      endTimeStamp: 'EndTimeStamp',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevelList: 'RiskLevelList',
      srcIp: 'SrcIp',
      startTimeStamp: 'StartTimeStamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTimeStamp: 'number',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      riskLevelList: { 'type': 'array', 'itemType': 'string' },
      srcIp: 'string',
      startTimeStamp: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.riskLevelList)) {
      $dara.Model.validateArray(this.riskLevelList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

