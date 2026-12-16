// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasAssetStatisticsColumnRequest extends $dara.Model {
  /**
   * @remarks
   * ```
   * http(s)://[Endpoint]/?Action=DescribeSasAssetStatisticsColumn
   * &<Common request parameters>
   * ```
   * 
   * @example
   * 1.2.3.4
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

