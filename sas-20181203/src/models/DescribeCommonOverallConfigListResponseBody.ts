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
   * - **off**: Off.
   * - **on**: On.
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
   * - **kdump_switch**: Proactive defense optimization experience
   * - **threat_detect**: Adaptive threat detection capability
   * - **suspicious_aggregation**: Associate alerting
   * - **alidetect**: File detection
   * - **USER-ENABLE-SWITCH-TYPE_38857**: High-risk operations executed by Linux entry services
   * - **USER-ENABLE-SWITCH-TYPE_50858**: High-risk operations executed by Linux web services
   * - **USER-ENABLE-SWITCH-TYPE_50859**: Suspicious operations executed by Linux entry services
   * - **USER-ENABLE-SWITCH-TYPE_50862**: Cloud Assistant advanced protection on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50867**: Malicious file injection on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50868**: Suspicious file injection on Linux
   * - **USER-ENABLE-SWITCH-TYPE_64025**: Command execution by Linux entry services [Enhanced pattern]
   * - **USER-ENABLE-SWITCH-TYPE_51229**: High-risk operations executed by Windows browser services
   * - **USER-ENABLE-SWITCH-TYPE_51230**: Suspicious operations executed by Windows entry services
   * - **USER-ENABLE-SWITCH-TYPE_51232**: High-risk operations executed by Windows system processes
   * - **USER-ENABLE-SWITCH-TYPE_51233**: High-risk operations executed by Windows Java services
   * - **USER-ENABLE-SWITCH-TYPE_51234**: High-risk operations executed by Windows Office components
   * - **USER-ENABLE-SWITCH-TYPE_51235**: High-risk operations executed by Windows web services
   * - **USER-ENABLE-SWITCH-TYPE_52820**: Malicious file injection on Windows
   * - **USER-ENABLE-SWITCH-TYPE_52826**: High-risk operations executed by Windows entry services
   * - **USER-ENABLE-SWITCH-TYPE_55251**: High-risk operations executed by Windows database services
   * - **USER-ENABLE-SWITCH-TYPE_63725**: Suspicious script or binary file injection by Windows entry services
   * - **USER-ENABLE-SWITCH-TYPE_3277**: Suspicious process startup on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50983**: Command obfuscation on Linux
   * - **USER-ENABLE-SWITCH-TYPE_51200**: Downloading and running malicious files via Linux command line
   * - **USER-ENABLE-SWITCH-TYPE_71131**: Suspicious behavior sequences executed by Linux entry services
   * - **USER-ENABLE-SWITCH-TYPE_51225**: High-risk commands executed by Windows PowerShell
   * - **USER-ENABLE-SWITCH-TYPE_51226**: Suspicious commands executed by Windows PowerShell
   * - **USER-ENABLE-SWITCH-TYPE_52821**: Suspicious process startup on Windows
   * - **USER-ENABLE-SWITCH-TYPE_57242**: Malicious command execution on Windows
   * - **USER-ENABLE-SWITCH-TYPE_57340**: Downloading and running malicious files via Windows command line
   * - **USER-ENABLE-SWITCH-TYPE_39659**: Protection for sensitive Windows registry keys
   * - **USER-ENABLE-SWITCH-TYPE_52816**: High-risk account manipulation on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54365**: Creation of service auto-start items on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54366**: Creation of high-risk auto-start items on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54367**: Creation of scheduled node auto-start items on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54368**: Creation of registry auto-start items on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54369**: Creation of WMI auto-start items on Windows
   * - **USER-ENABLE-SWITCH-TYPE_50869**: Unauthorized execution of high-risk commands on Linux
   * - **USER-ENABLE-SWITCH-TYPE_53272**: Privilege escalation by exploiting kernel vulnerabilities on Linux
   * - **USER-ENABLE-SWITCH-TYPE_54395**: Unauthorized reading and writing of sensitive files on Linux
   * - **USER-ENABLE-SWITCH-TYPE_57897**: Suspected privilege escalation on Linux
   * - **USER-ENABLE-SWITCH-TYPE_52825**: Unauthorized execution of high-risk commands on Windows
   * - **USER-ENABLE-SWITCH-TYPE_5507**: Malicious drivers on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50876**: Evasion of security software on Linux
   * - **USER-ENABLE-SWITCH-TYPE_53168**: Process debugging on Linux
   * - **USER-ENABLE-SWITCH-TYPE_54699**: Dynamic-link library hijacking on Linux
   * - **USER-ENABLE-SWITCH-TYPE_62981**: Bypassing security monitoring on Linux
   * - **USER-ENABLE-SWITCH-TYPE_52815**: Loading of high-risk drivers on Windows
   * - **USER-ENABLE-SWITCH-TYPE_52823**: Running of high-risk ARK tools on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54373**: Evasion of security software on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54374**: Intrusion trace clearing on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54265**: PAM module hijacking on Linux
   * - **USER-ENABLE-SWITCH-TYPE_54953**: HashDump attacks on Linux
   * - **USER-ENABLE-SWITCH-TYPE_54383**: Credential theft by Mimikatz on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54384**: HashDump attacks on Windows
   * - **USER-ENABLE-SWITCH-TYPE_50861**: Information probing on Linux
   * - **USER-ENABLE-SWITCH-TYPE_52818**: Information probing on Windows
   * - **USER-ENABLE-SWITCH-TYPE_54034**: Internal network scanning on Linux
   * - **USER-ENABLE-SWITCH-TYPE_51228**: High-risk lateral movement tools on Windows
   * - **USER-ENABLE-SWITCH-TYPE_50870**: Reverse shells on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50873**: Command execution by web shells
   * - **USER-ENABLE-SWITCH-TYPE_51236**: Reverse shells on Windows
   * - **USER-ENABLE-SWITCH-TYPE_50877**: Malicious program communication on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50884**: Suspicious worm script behavior on Linux
   * - **USER-ENABLE-SWITCH-TYPE_50885**: Malicious script behavior on Linux
   * - **USER-ENABLE-SWITCH-TYPE_51201**: Ransomware virus on Linux
   * - **USER-ENABLE-SWITCH-TYPE_51202**: Suspicious ransomware behavior on Linux
   * - **USER-ENABLE-SWITCH-TYPE_52827**: Ransomware virus on Windows
   * - **USER-ENABLE-SWITCH-TYPE_52828**: Suspicious ransomware behavior on Windows
   * - **USER-ENABLE-SWITCH-TYPE_52829**: Delete system backup behavior on Windows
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
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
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

