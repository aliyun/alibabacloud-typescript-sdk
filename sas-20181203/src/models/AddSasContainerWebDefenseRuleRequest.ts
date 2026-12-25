// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSasContainerWebDefenseRuleRequestPathConfDTOList extends $dara.Model {
  /**
   * @remarks
   * The backup path.
   * 
   * @example
   * /tmp/test
   */
  backupPath?: string;
  /**
   * @remarks
   * The action to perform. Valid values:
   * - **block**: Block.
   * - **audit**: Alert.
   * 
   * @example
   * audit
   */
  defenseMode?: string;
  /**
   * @remarks
   * The defense path.
   * 
   * This parameter is required.
   * 
   * @example
   * /usr/test/
   */
  defensePath?: string;
  /**
   * @remarks
   * The excluded file.
   * 
   * @example
   * /usr/test/aa
   */
  excludeFile?: string;
  /**
   * @remarks
   * The excluded file path.
   * 
   * @example
   * /usr/test/tt
   */
  excludeFilePath?: string;
  /**
   * @remarks
   * The excluded file type.
   * 
   * @example
   * jsp
   */
  excludeFileType?: string;
  /**
   * @remarks
   * The Defense mode. Valid values:
   * - **0**: Basic pattern (whitelist).
   * - **1**: Complex pattern (blacklist).
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  guardType?: number;
  /**
   * @remarks
   * The included file.
   * 
   * @example
   * /usr/test/t1
   */
  includeFile?: string;
  /**
   * @remarks
   * The included file type.
   * 
   * @example
   * *.jsp
   */
  includeFileType?: string;
  /**
   * @remarks
   * The list of whitelisted processes.
   * 
   * This parameter is required.
   */
  processPathList?: string[];
  static names(): { [key: string]: string } {
    return {
      backupPath: 'BackupPath',
      defenseMode: 'DefenseMode',
      defensePath: 'DefensePath',
      excludeFile: 'ExcludeFile',
      excludeFilePath: 'ExcludeFilePath',
      excludeFileType: 'ExcludeFileType',
      guardType: 'GuardType',
      includeFile: 'IncludeFile',
      includeFileType: 'IncludeFileType',
      processPathList: 'ProcessPathList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupPath: 'string',
      defenseMode: 'string',
      defensePath: 'string',
      excludeFile: 'string',
      excludeFilePath: 'string',
      excludeFileType: 'string',
      guardType: 'number',
      includeFile: 'string',
      includeFileType: 'string',
      processPathList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.processPathList)) {
      $dara.Model.validateArray(this.processPathList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddSasContainerWebDefenseRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The list of defense paths for the rule.
   */
  pathConfDTOList?: AddSasContainerWebDefenseRuleRequestPathConfDTOList[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * test-2020
   */
  ruleName?: string;
  static names(): { [key: string]: string } {
    return {
      pathConfDTOList: 'PathConfDTOList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleName: 'RuleName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pathConfDTOList: { 'type': 'array', 'itemType': AddSasContainerWebDefenseRuleRequestPathConfDTOList },
      resourceDirectoryAccountId: 'number',
      ruleName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.pathConfDTOList)) {
      $dara.Model.validateArray(this.pathConfDTOList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

