// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHoneypotAttackStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned page. Pages start from page **1**. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end time. The value is a UNIX timestamp.
   * 
   * @example
   * 1675058931215
   */
  endTimeStamp?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging. In a paged query, the default number of entries per page is 20. If the PageSize parameter is left empty, 20 entries are returned by default. We recommend that you specify a value for the PageSize parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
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
   * The source IP address of the attack.
   * 
   * This parameter is required.
   * 
   * @example
   * 47.92.139.**
   */
  srcIp?: string;
  /**
   * @remarks
   * The start time. The value is a UNIX timestamp.
   * 
   * @example
   * 1681624877761
   */
  startTimeStamp?: number;
  /**
   * @remarks
   * The type of statistics information for the attack source. Valid values:
   * 
   * - **TOP_ATTACKED_AGENT**: The top 5 probes by number of attacks.
   * - **TOP_ATTACKED_IP**: The top 5 IP addresses by number of attacks.
   * - **ATTACK_EVENT_TYPE**: The intrusion event type.
   * - **ATTACK_HONEYPOT_TYPE**: The type of the compromised honeypot.
   * 
   * This parameter is required.
   * 
   * @example
   * TOP_ATTACKED_IP
   */
  statisticsType?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endTimeStamp: 'EndTimeStamp',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevelList: 'RiskLevelList',
      srcIp: 'SrcIp',
      startTimeStamp: 'StartTimeStamp',
      statisticsType: 'StatisticsType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endTimeStamp: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskLevelList: { 'type': 'array', 'itemType': 'string' },
      srcIp: 'string',
      startTimeStamp: 'number',
      statisticsType: 'string',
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

