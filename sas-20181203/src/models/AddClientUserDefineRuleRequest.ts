// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddClientUserDefineRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The action type. Valid values:
   * 
   * - **0**: Add to whitelist
   * - **1**: Add to blacklist
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  actionType?: number;
  /**
   * @remarks
   * The command line.
   * 
   * @example
   * /usr/sbin/s****
   */
  cmdline?: string;
  /**
   * @remarks
   * The traffic direction for standard IP rules (Type 9). A value of in indicates inbound traffic, and a value of out indicates outbound traffic.
   * 
   * @example
   * out
   */
  direction?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * The file path.
   * 
   * @example
   * /etc/pam****
   */
  filePath?: string;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 10.240.XX.XX
   */
  IP?: string;
  /**
   * @remarks
   * The list of process hashes.
   * 
   * @example
   * 0c9045b5bec90f9825f1f3f64dd4****
   */
  md5List?: string;
  /**
   * @remarks
   * The name of the custom rule.
   * 
   * This parameter is required.
   * 
   * @example
   * Rule 1
   */
  name?: string;
  /**
   * @remarks
   * The new file path for file renaming.
   * 
   * @example
   * /etc/pam****
   */
  newFilePath?: string;
  /**
   * @remarks
   * The parent command line.
   * 
   * @example
   * /usr/sbin/s****
   */
  parentCmdline?: string;
  /**
   * @remarks
   * The parent process path.
   * 
   * @example
   * c:/windows/system32/i****
   */
  parentProcPath?: string;
  /**
   * @remarks
   * The operating system to which the rule applies. Specify the platform based on the rule type (Type). Valid values:
   * - **linux**: Linux operating system. Supported rule types are 2, 3, 4, 6, 7, 8, and 9.
   * - **windows**: Windows operating system. Supported rule types are 2, 3, 4, 5, 6, 7, 8, and 9.
   * - **all**: All operating systems. Supported rule types are 1 and 10.
   * 
   * @example
   * linux
   */
  platform?: string;
  /**
   * @remarks
   * **[Deprecated]** The port number.
   * 
   * @example
   * 22
   * 
   * @deprecated
   */
  port?: number;
  /**
   * @remarks
   * The port number. Valid values: **1** to **65535**.
   * 
   * @example
   * 80
   */
  portStr?: string;
  /**
   * @remarks
   * The process path.
   * 
   * @example
   * c:/windows/system32/i****
   */
  procPath?: string;
  /**
   * @remarks
   * The registry value.
   * 
   * @example
   * *SECOH-QAD.exe*
   */
  registryContent?: string;
  /**
   * @remarks
   * The registry key.
   * 
   * @example
   * HKEY_DYN_****
   */
  registryKey?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies whether machines are automatically added to the rule. Default value: add. Valid values:
   * 
   * - **add**: Added by default.
   * - **del**: Not added by default.
   * 
   * @example
   * add
   */
  targetDefault?: string;
  /**
   * @remarks
   * The rule type. Valid values:
   * 
   * - **1**: Process hash.
   * - **2**: Command line.
   * - **3**: Process network.
   * - **4**: File read and write.
   * - **5**: Registry operation.
   * - **6**: Dynamic-link library loading.
   * - **7**: File renaming.
   * - **8**: Network domain name.
   * - **9**: Network IP address.
   * - **10**: File path.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      actionType: 'ActionType',
      cmdline: 'Cmdline',
      direction: 'Direction',
      domain: 'Domain',
      filePath: 'FilePath',
      IP: 'IP',
      md5List: 'Md5List',
      name: 'Name',
      newFilePath: 'NewFilePath',
      parentCmdline: 'ParentCmdline',
      parentProcPath: 'ParentProcPath',
      platform: 'Platform',
      port: 'Port',
      portStr: 'PortStr',
      procPath: 'ProcPath',
      registryContent: 'RegistryContent',
      registryKey: 'RegistryKey',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      targetDefault: 'TargetDefault',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionType: 'number',
      cmdline: 'string',
      direction: 'string',
      domain: 'string',
      filePath: 'string',
      IP: 'string',
      md5List: 'string',
      name: 'string',
      newFilePath: 'string',
      parentCmdline: 'string',
      parentProcPath: 'string',
      platform: 'string',
      port: 'number',
      portStr: 'string',
      procPath: 'string',
      registryContent: 'string',
      registryKey: 'string',
      resourceDirectoryAccountId: 'number',
      targetDefault: 'string',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

