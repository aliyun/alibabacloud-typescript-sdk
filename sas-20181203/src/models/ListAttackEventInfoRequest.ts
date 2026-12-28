// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAttackEventInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The attacked asset. You can specify the instance name, public IP address, or private IP address.
   * 
   * @example
   * instance_**
   */
  attackInstance?: string;
  /**
   * @remarks
   * The attack type. Valid values:
   * - 9: SQL Server brute-force attacks
   * - 5: SSH brute-force attacks
   * - 6: RDP brute-force attacks
   * - 101: Java Struts2 attack interception
   * - 102: Redis attack interception
   * - 103: AntSword WebShell communication
   * - 104: China Chopper WebShell communication
   * - 133: XISE WebShell communication
   * - 161: WebShell upload
   * - 209: PHP WebShell upload
   * - 210: JSP WebShell upload
   * - 211: ASP WebShell upload
   * - 215: WebShell upload with special suffix
   * - ai_webshell: Intelligent defense against WebShell upload
   * - java_common_rce: Interception of common Java RCE vulnerabilities
   * - alinet_webrce: Adaptive web attack defense
   * 
   * @example
   * 9
   */
  attackType?: string;
  /**
   * @remarks
   * The page number of the current page for paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The Attack Target Ports.
   * 
   * @example
   * 9085
   */
  dstPort?: string;
  /**
   * @remarks
   * The timestamp of the end time.
   * 
   * This parameter is required. If you do not specify this parameter, the API returns an HTTP 400 error.
   * 
   * @example
   * 1753152532550
   */
  endTime?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page for paging in a paged query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the Resource Directory folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The Attack Source IP Addresses.
   * 
   * @example
   * 185.237.96.***
   */
  srcIp?: string;
  /**
   * @remarks
   * The timestamp of the start time.
   * 
   * The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required. If you do not specify this parameter, the API returns an HTTP 400 error.
   * 
   * @example
   * 1752547732549
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      attackInstance: 'AttackInstance',
      attackType: 'AttackType',
      currentPage: 'CurrentPage',
      dstPort: 'DstPort',
      endTime: 'EndTime',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      srcIp: 'SrcIp',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackInstance: 'string',
      attackType: 'string',
      currentPage: 'number',
      dstPort: 'string',
      endTime: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      srcIp: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

