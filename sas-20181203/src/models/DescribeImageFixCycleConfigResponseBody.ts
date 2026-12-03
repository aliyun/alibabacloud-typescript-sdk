// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageFixCycleConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The scheduled repair cycle. Unit: days.
   * 
   * @example
   * 7
   */
  imageFixCycle?: number;
  /**
   * @remarks
   * The switch for scheduled image repair. Valid values:
   * - **on**: Enabled.
   * - **off**: Disabled.
   * 
   * @example
   * on
   */
  imageFixSwitch?: string;
  /**
   * @remarks
   * The scope of scheduled image repair. This parameter is in JSON format and contains the following fields:
   * 
   * - **type**: The target type, which is fixed to repo.
   * - **target**: The target content, in the format of namespace/image repository.
   * 
   * @example
   * {\"type\":\"repo\",\"target\":[\"qa-dac/yyuan9\",\"cdp-uat/zentao\",\"cafdms-qa/xxl-job-admin\",\"cafdms-qa/utils/jdk\",\"cafmfbi/ui\",\"cdp-uat/tradingdesk-webapp\"]}
   */
  imageFixTarget?: string;
  /**
   * @remarks
   * The time range during which the image was modified. Unit: days.
   * 
   * @example
   * 30
   */
  imageTimeRange?: number;
  static names(): { [key: string]: string } {
    return {
      imageFixCycle: 'ImageFixCycle',
      imageFixSwitch: 'ImageFixSwitch',
      imageFixTarget: 'ImageFixTarget',
      imageTimeRange: 'ImageTimeRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageFixCycle: 'number',
      imageFixSwitch: 'string',
      imageFixTarget: 'string',
      imageTimeRange: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeImageFixCycleConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeImageFixCycleConfigResponseBodyData;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * D65AADFC-1D20-5A6A-8F6A-9FA53C0D****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeImageFixCycleConfigResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

