// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteHoneypotProbeBindRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the service binding record.
   * 
   * @example
   * aa20815f-f0f3-4e3b-8e13-55771742****
   */
  bindId?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The probe ID.
   * You can invoke the [ListHoneypotProbe](~~ListHoneypotProbe~~) operation to obtain this parameter.
   * Note: This parameter is required. If you do not specify this parameter, the API returns an InvalidParam fault (HTTP 400) with the error message "The parameter probeId should not be null".
   * 
   * @example
   * aa234650-cfcf-4e25-b61f-c58f603f****
   */
  probeId?: string;
  /**
   * @remarks
   * The ID of the member accounts of the resource folder (Alibaba Cloud account).
   * You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      bindId: 'BindId',
      lang: 'Lang',
      probeId: 'ProbeId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindId: 'string',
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

