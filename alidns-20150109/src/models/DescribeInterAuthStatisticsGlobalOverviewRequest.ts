// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInterAuthStatisticsGlobalOverviewRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the language of the returned zone names. Valid values:
   * * **zh-CN**: Chinese.
   * * **en-US** (default): English.
   * 
   * @example
   * en-US
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate a parameter value from your client to ensure that the value is unique across different requests. The ClientToken parameter supports only ASCII characters and can be up to 64 characters in length.
   * 
   * @example
   * 23445411234395894586....
   */
  clientToken?: string;
  /**
   * @remarks
   * The statistical period.
   * 
   * @example
   * DAY
   */
  overviewPeriod?: string;
  /**
   * @remarks
   * The service region.
   * 
   * @example
   * cn-beijing
   */
  serverRegion?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      clientToken: 'ClientToken',
      overviewPeriod: 'OverviewPeriod',
      serverRegion: 'ServerRegion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      clientToken: 'string',
      overviewPeriod: 'string',
      serverRegion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

