// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeEventLogRequest extends $dara.Model {
  /**
   * @remarks
   * The attack type of the intrusion prevention event. Valid values:
   * - **1**: Abnormal connection.
   * - **2**: Command execution.
   * - **3**: Brute-force attack.
   * - **4**: Scan.
   * - **5**: Other.
   * - **6**: Information leakage.
   * - **7**: DoS attack.
   * - **8**: Overflow attack.
   * - **9**: Web attack.
   * - **10**: Trojan backdoor.
   * - **11**: Virus or worm.
   * - **12**: Mining behavior.
   * - **13**: Reverse shell.
   * 
   * > If you do not specify this parameter, all attack types are queried.
   * 
   * @example
   * 13
   */
  attackType?: number;
  /**
   * @remarks
   * The page number for a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: string;
  /**
   * @remarks
   * The destination IP address to query. If you specify this parameter, the system queries intrusion prevention events that involve this destination IP address.
   * 
   * @example
   * 10.0.XX.XX
   */
  dstIP?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1731551104
   */
  endTime?: string;
  /**
   * @remarks
   * The type of Cloud Firewall. Valid values:
   * - **VpcFirewall**: VPC firewall.
   * - **InternetFirewall** (default): Internet firewall.
   * 
   * @example
   * [
   *   "internet",
   *   "vpc",
   *   "nat"
   * ]
   */
  firewallType?: string;
  /**
   * @remarks
   * Filters logs precisely by TLS handshake result. This parameter takes effect only when LogType is set to tls and is ignored for other types. Valid values: bypass, alert, and failed. If you do not specify this parameter, records of the bypass, alert, and failed types are returned. Normal traffic with a successful handshake (success) is not returned.
   * 
   * @example
   * pass
   */
  handleRes?: string;
  /**
   * @remarks
   * The language in which you want to receive messages.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The log type.
   * 
   * @example
   * 1
   */
  logType?: string;
  /**
   * @remarks
   * The number of entries to return per page.
   * 
   * Default value: **6**, which indicates that 6 entries are returned on each page. Maximum value: **10**.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The rule ID.
   * 
   * @example
   * c0f5caed-d6a5-11e8-8298-00163e109533
   */
  ruleId?: string;
  /**
   * @remarks
   * The defense status of Cloud Firewall. Valid values:
   * - **1**: Alert.
   * - **2**: Block.
   * 
   * > If you do not specify this parameter, all defense statuses are queried.
   * 
   * @example
   * 0
   */
  ruleResult?: string;
  /**
   * @remarks
   * The tracing code.
   * 
   * This parameter is required.
   * 
   * @example
   * yundun
   */
  sourceCode?: string;
  /**
   * @remarks
   * The source IP address of the visitor.
   * 
   * @example
   * 60.182.79.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The source IP address to query. If you specify this parameter, the system queries intrusion prevention events that involve this source IP address.
   * 
   * @example
   * 47.92.x.x
   */
  srcIP?: string;
  /**
   * @remarks
   * The TLS handshake result.
   * 
   * @example
   * failed
   */
  sslHandshakeRes?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1692504764000
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      attackType: 'AttackType',
      currentPage: 'CurrentPage',
      dstIP: 'DstIP',
      endTime: 'EndTime',
      firewallType: 'FirewallType',
      handleRes: 'HandleRes',
      lang: 'Lang',
      logType: 'LogType',
      pageSize: 'PageSize',
      ruleId: 'RuleId',
      ruleResult: 'RuleResult',
      sourceCode: 'SourceCode',
      sourceIp: 'SourceIp',
      srcIP: 'SrcIP',
      sslHandshakeRes: 'SslHandshakeRes',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackType: 'number',
      currentPage: 'string',
      dstIP: 'string',
      endTime: 'string',
      firewallType: 'string',
      handleRes: 'string',
      lang: 'string',
      logType: 'string',
      pageSize: 'string',
      ruleId: 'string',
      ruleResult: 'string',
      sourceCode: 'string',
      sourceIp: 'string',
      srcIP: 'string',
      sslHandshakeRes: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

