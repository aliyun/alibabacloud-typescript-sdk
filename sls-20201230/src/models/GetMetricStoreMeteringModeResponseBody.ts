// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMetricStoreMeteringModeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current billing method of the Metricstore. A value of ChargeByFunction indicates the [pay-by-feature](https://help.aliyun.com/document_detail/48220.html) billing method. A value of ChargeByDataIngest indicates the [pay-by-ingested-data](https://help.aliyun.com/document_detail/2365756.html) billing method.
   * 
   * @example
   * ChargeByFunction
   */
  meteringMode?: string;
  static names(): { [key: string]: string } {
    return {
      meteringMode: 'meteringMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      meteringMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

