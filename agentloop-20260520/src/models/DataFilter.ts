// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataFilter extends $dara.Model {
  maxRecords?: number;
  provided?: { [key: string]: any };
  query?: string;
  samplingRate?: number;
  serviceNames?: string[];
  static names(): { [key: string]: string } {
    return {
      maxRecords: 'maxRecords',
      provided: 'provided',
      query: 'query',
      samplingRate: 'samplingRate',
      serviceNames: 'serviceNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxRecords: 'number',
      provided: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      query: 'string',
      samplingRate: 'number',
      serviceNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.provided) {
      $dara.Model.validateMap(this.provided);
    }
    if(Array.isArray(this.serviceNames)) {
      $dara.Model.validateArray(this.serviceNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

