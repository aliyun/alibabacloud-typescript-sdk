// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosEventAreaResponseBodyAreas extends $dara.Model {
  /**
   * @remarks
   * The code of the attack source region, including Chinese regions (at the province or city level) and international regions (at the country level). For example, **110000** indicates Beijing, China, and **us** indicates the United States.
   * 
   * > For more information about the valid values of this parameter, see [China and international regions](https://help.aliyun.com/document_detail/167926.html).
   * 
   * @example
   * 110000
   */
  area?: string;
  /**
   * @remarks
   * The number of request packets from the attack source region.
   * 
   * @example
   * 228
   */
  inPkts?: number;
  static names(): { [key: string]: string } {
    return {
      area: 'Area',
      inPkts: 'InPkts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      area: 'string',
      inPkts: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDDosEventAreaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the attack source regions.
   */
  areas?: DescribeDDosEventAreaResponseBodyAreas[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 11710C9F-BC5E-481A-BEC5-C6D8FBFCA827
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      areas: 'Areas',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      areas: { 'type': 'array', 'itemType': DescribeDDosEventAreaResponseBodyAreas },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.areas)) {
      $dara.Model.validateArray(this.areas);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

