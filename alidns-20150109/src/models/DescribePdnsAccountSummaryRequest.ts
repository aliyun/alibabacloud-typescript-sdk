// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsAccountSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The end date of the query. Format: YYYY-MM-DD.
   * 
   * @example
   * 2024-07-01
   */
  endDate?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values: zh for Chinese and en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The start date of the query. Format: YYYY-MM-DD.
   * 
   * @example
   * 2024-06-14
   */
  startDate?: string;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      lang: 'Lang',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'string',
      lang: 'string',
      startDate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

