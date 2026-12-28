// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHoneypotProbeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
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
   * The ID of the probe.
   * >You can call the [ListHoneypotProbe](~~ListHoneypotProbe~~) operation to query this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * d6c1ebc9-a90d-4c9e-9490-328814d1ca00
   */
  probeId?: string;
  /**
   * @remarks
   * The ID of the Resource folder member accounts (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      probeId: 'ProbeId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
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

