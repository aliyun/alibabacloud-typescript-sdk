// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSuspiciousUUIDConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of proactive defense to query. Valid values:
   * 
   * - **auto_breaking**: anti-virus
   * - **ransomware_breaking**: anti-ransomware (bait capture)
   * - **webshell_cloud_breaking**: web shell connection defense
   * - **alinet**: malicious network behavior defense
   * - **alisecguard**: client self-protection
   * 
   * This parameter is required.
   * 
   * @example
   * alinet
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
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

