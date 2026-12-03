// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAttackAnalysisDataRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform Base64 encoding on **client_url** in the query results. Valid values:
   * 
   * - **true**: yes
   * - **false**: no
   * 
   * @example
   * true
   */
  base64?: string;
  /**
   * @remarks
   * The number of the page to return. Pages start from **1**.
   * 
   * > If you set Type to **DETAILS**, this parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The filter conditions for attack events.
   * > Description of the crack_type field:
   * > - 3: MySQL brute-force attacks
   * > - 4: FTP brute-force attacks
   * > - 5: SSH brute-force attacks
   * > - 6: RDP brute-force attacks
   * > - 9: SQL Server brute-force attacks
   * > - 101: Java Struts2 attack interception
   * > - 102: Redis attack interception
   * > - 103: AntSword WebShell communication
   * > - 104: China Chopper WebShell communication
   * > - 133: XISE WebShell communication
   * > - sqli: SQL injection
   * > - codei: code execution
   * > - xss: XSS attack
   * > - lfi: local file inclusion (LFI)
   * > - rfi: remote file inclusion (RFI)
   * > - webshell: web shell
   * > - upload: upload vulnerability
   * > - path: directory traversal
   * > - bypass: unauthorized access
   * > - csrf: CSRF
   * > - crlf: CRLF
   * > - other: other
   * 
   * @example
   * {"crack_type":"9"}
   */
  data?: string;
  /**
   * @remarks
   * The timestamp when the attack ended. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1649040221
   */
  endTime?: number;
  /**
   * @remarks
   * The language of the request and response messages. Default value: **zh**. Valid values:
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
   * Settings for the paged query: the number of attack events to return on each paging page.
   * > If you set Type to **DETAILS**, this parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The timestamp when the attack started. By default, the data of the last 7 days is queried. Unit: seconds.
   * > The start time can only be within the last 40 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 1644027670
   */
  startTime?: number;
  /**
   * @remarks
   * The details of the attack analysis. Valid values:
   * 
   * - **TOTAL**: the number of attacks
   * - **TREND**: the attack trend
   * - **PIE_CHART**: Attack Type Distribution
   * - **SOURCE_TOP**: the top 5 attack sources
   * - **CLIENT_TOP**: the top 5 attacked assets
   * - **DETAILS**: the list of attack details
   * 
   * > If you set Type to **DETAILS**, the paging parameters are required.
   * 
   * This parameter is required.
   * 
   * @example
   * DETAILS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      base64: 'Base64',
      currentPage: 'CurrentPage',
      data: 'Data',
      endTime: 'EndTime',
      lang: 'Lang',
      pageSize: 'PageSize',
      startTime: 'StartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      base64: 'string',
      currentPage: 'number',
      data: 'string',
      endTime: 'number',
      lang: 'string',
      pageSize: 'number',
      startTime: 'number',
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

