// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddImageVulWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the request and response. Default value: zh. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The reason for adding the entry to the whitelist.
   * 
   * @example
   * already config in another way
   */
  reason?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the whitelist. Valid values:
   * - **image**: image
   * - **agentless**: agentless
   * 
   * @example
   * image
   */
  source?: string;
  /**
   * @remarks
   * The operation target. This parameter is in JSON format and contains the following fields:
   * 
   * - **type**: the target type. Set the value to repo.
   * - **target**: the target content. Format: namespace/repository.
   * 
   * @example
   * {\"type\":\"repo\",\"target\":[\"sas_test/script_0209\",\"sas_test/script\"]}
   */
  target?: string;
  /**
   * @remarks
   * The vulnerability type. Valid values:
   * - **cve**: system vulnerability
   * - **sca**: application vulnerability
   * 
   * @example
   * cve
   */
  type?: string;
  /**
   * @remarks
   * The whitelist. This parameter is in JSON format and contains the following fields:
   * 
   * - **Type**: the vulnerability type. Valid values: cve and sca.
   * - **Name**: the name in the vulnerability announcement.
   * - **AliasName**: the alias in the vulnerability announcement.
   * 
   * @example
   * [{\"Type\":\"sca\",\"Name\":\"imgsca:java:spring-core:AVD-2022-1124599\",\"AliasName\":\"Spring Framework JDK >= 9 (CVE-2022-22965)\"}]
   */
  whitelist?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      reason: 'Reason',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
      target: 'Target',
      type: 'Type',
      whitelist: 'Whitelist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      reason: 'string',
      resourceDirectoryAccountId: 'number',
      source: 'string',
      target: 'string',
      type: 'string',
      whitelist: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

