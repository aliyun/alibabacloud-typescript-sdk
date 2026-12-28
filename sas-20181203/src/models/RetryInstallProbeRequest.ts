// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetryInstallProbeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the probe.
   * > You can call the [ListHoneypotProbe](~~ListHoneypotProbe~~) operation to obtain this parameter.
   * 
   * @example
   * c4c47cc1-f60a-4b2f-bcdb-9aed6644****
   */
  probeId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      probeId: 'ProbeId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      probeId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

