// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCommonOverallConfigListResponseBodyOverallList extends $dara.Model {
  /**
   * @remarks
   * The list of asset authorization versions.
   */
  authVersionList?: string[];
  /**
   * @remarks
   * The switch status. Valid values:
   * - **off**: Disabled.
   * - **on**: Enabled.
   * 
   * @example
   * on
   */
  config?: string;
  /**
   * @remarks
   * The total number of main switch configurations queried.
   * 
   * @example
   * 184
   */
  totalCount?: number;
  /**
   * @remarks
   * The configuration type. Valid values:
   * 
   * - **kdump_switch**: Proactive defense optimization.
   * - **threat_detect**: Adaptive threat detection.
   * - **suspicious_aggregation**: Alerting associate.
   * - **alidetect**: File detection.
   * - **USER-ENABLE-SWITCH-TYPE_38857**: High-risk operations executed by Linux entry services.
   * - **USER-ENABLE-SWITCH-TYPE_50858**: High-risk operations executed by Linux web services.
   * - **USER-ENABLE-SWITCH-TYPE_50859**: Suspicious operations executed by Linux entry services.
   * - **USER-ENABLE-SWITCH-TYPE_50862**: Advanced protection for Linux Cloud Assistant.
   * - **USER-ENABLE-SWITCH-TYPE_50867**: Malicious file implantation in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_50868**: Suspicious file implantation in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_64025**: Command execution by Linux entry services [Enhanced pattern].
   * - **USER-ENABLE-SWITCH-TYPE_51229**: High-risk operations executed by Windows browser services.
   * - **USER-ENABLE-SWITCH-TYPE_51230**: Suspicious operations executed by Windows entry services.
   * - **USER-ENABLE-SWITCH-TYPE_51232**: High-risk operations executed by Windows system processes.
   * - **USER-ENABLE-SWITCH-TYPE_51233**: High-risk operations executed by Windows Java services.
   * - **USER-ENABLE-SWITCH-TYPE_51234**: High-risk operations executed by Windows Office components.
   * - **USER-ENABLE-SWITCH-TYPE_51235**: High-risk operations executed by Windows web services.
   * - **USER-ENABLE-SWITCH-TYPE_52820**: Malicious file implantation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_52826**: High-risk operations executed by Windows entry services.
   * - **USER-ENABLE-SWITCH-TYPE_55251**: High-risk operations executed by Windows database services.
   * - **USER-ENABLE-SWITCH-TYPE_63725**: Suspicious script or binary file implantation by Windows entry services.
   * - **USER-ENABLE-SWITCH-TYPE_3277**: Suspicious process startup in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_50983**: Command obfuscation in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_51200**: Malicious file download and execution via Linux command line.
   * - **USER-ENABLE-SWITCH-TYPE_71131**: Suspicious behavior sequences executed by Linux entry services.
   * - **USER-ENABLE-SWITCH-TYPE_51225**: High-risk commands executed by Windows PowerShell.
   * - **USER-ENABLE-SWITCH-TYPE_51226**: Suspicious commands executed by Windows PowerShell.
   * - **USER-ENABLE-SWITCH-TYPE_52821**: Suspicious process startup in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_57242**: Malicious command execution in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_57340**: Malicious file download and execution via Windows command line.
   * - **USER-ENABLE-SWITCH-TYPE_39659**: Protection of sensitive registry keys in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_52816**: High-risk account manipulation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54365**: Service auto-start item creation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54366**: High-risk auto-start item creation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54367**: Scheduled node auto-start item creation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54368**: Registry auto-start item creation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54369**: WMI auto-start item creation in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_50869**: Unauthorized execution of high-risk commands in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_53272**: Privilege escalation by exploiting kernel vulnerabilities in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_54395**: Unauthorized reading and writing of sensitive files in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_57897**: Suspected privilege escalation in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_52825**: Unauthorized execution of high-risk commands in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_5507**: Malicious drivers in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_50876**: Security software evasion in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_53168**: Process debugging in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_54699**: Dynamic-link library hijacking in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_62981**: Security monitoring bypass in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_52815**: High-risk driver loading in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_52823**: High-risk ARK tool execution in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54373**: Security software evasion in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54374**: Intrusion trace clearing in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54265**: PAM module hijacking in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_54953**: HashDump attacks in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_54383**: MimiKatz credential theft in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54384**: HashDump attacks in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_50861**: Information probing in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_52818**: Information probing in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_54034**: Internal network scanning in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_51228**: High-risk lateral movement tools in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_50870**: Reverse shells in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_50873**: Command execution by webshells.
   * - **USER-ENABLE-SWITCH-TYPE_51236**: Reverse shells in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_50877**: Malicious program communication in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_50884**: Suspicious worm script behavior in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_50885**: Malicious script behavior in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_51201**: Ransomware virus in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_51202**: Suspicious ransomware behavior in Linux.
   * - **USER-ENABLE-SWITCH-TYPE_52827**: Ransomware virus in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_52828**: Suspicious ransomware behavior in Windows.
   * - **USER-ENABLE-SWITCH-TYPE_52829**: System backup delete behavior in Windows.
   * 
   * @example
   * kdump_switch
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      authVersionList: 'AuthVersionList',
      config: 'Config',
      totalCount: 'TotalCount',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authVersionList: { 'type': 'array', 'itemType': 'string' },
      config: 'string',
      totalCount: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.authVersionList)) {
      $dara.Model.validateArray(this.authVersionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCommonOverallConfigListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of configuration information for the main switches.
   */
  overallList?: DescribeCommonOverallConfigListResponseBodyOverallList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * CE500770-42D3-442E-9DDD-156E0F9F3B45
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      overallList: 'OverallList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overallList: { 'type': 'array', 'itemType': DescribeCommonOverallConfigListResponseBodyOverallList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.overallList)) {
      $dara.Model.validateArray(this.overallList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

