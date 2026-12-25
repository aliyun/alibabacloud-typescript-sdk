// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePluginSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the plug-in. Valid values:
   * 
   * - alinet: AliNet.
   * 
   * - alisecguard: Self-protection.
   * 
   * - alihips: AliHips.
   * 
   * - alidetect: AliDetect.
   * 
   * - yundunmonitor: YundunMonitor.
   * 
   * > This parameter is required. If this parameter is not specified, the API returns HTTP 400 and the error code -101.
   * 
   * @example
   * alihips
   */
  pluginName?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      pluginName: 'PluginName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      pluginName: 'string',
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

