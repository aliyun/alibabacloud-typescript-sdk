// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyClientUserDefineRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values:
   * 
   * - **0**: Adds to the whitelist.
   * - **1**: Adds to the blacklist.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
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
   * The traffic direction for common IP rules (Type 9). in indicates the inbound direction, and out indicates the outbound direction.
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
   * /etc/pam.d/su****
   */
  filePath?: string;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 1.1.XX.XX
   */
  IP?: string;
  /**
   * @remarks
   * The ID of the custom rule.
   * 
   * > You can call the [ListClientUserDefineRules](~~ListClientUserDefineRules~~) operation to retrieve the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 210****
   */
  id?: number;
  /**
   * @remarks
   * The list of process hashes.
   * 
   * @example
   * aa5ee3ed4363c9d195a591a70281****,3e522d6f3bf5cf88bb77e9ff3d13****
   */
  md5List?: string;
  /**
   * @remarks
   * The rule name.
   * > Note: If the name length exceeds the limit, the operation returns UserDefineRuleNameTooLong (HTTP 400) with the error message "The name of the custom rule is too long."
   * 
   * @example
   * Rule****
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
   * C:/Windows/System32/cmd****
   */
  parentProcPath?: string;
  /**
   * @remarks
   * The operating system to which the rule applies. Specify the platform based on the rule type (Type). Valid values:
   * 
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
   * The port number. Valid values: 1 to 65535.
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
   * /root/1111/****
   * 
   * **if can be null:**
   * false
   */
  procPath?: string;
  /**
   * @remarks
   * The registry value.
   * 
   * @example
   * SECOH-QAD****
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
   * The rule type. Valid values:
   * 
   * - **1**: Process hash.
   * - **2**: Command line.
   * - **3**: Process network.
   * - **4**: File read and write.
   * - **5**: Registry operation.
   * - **6**: Dynamic-link library loading.
   * - **7**: File renaming.
   * 
   * This parameter is required. If you do not specify this parameter, the service returns InvalidUserDefineRuleType (HTTP 400) with the error message Invalid Type value.
   * 
   * @example
   * 2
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
      id: 'Id',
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
      id: 'number',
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

